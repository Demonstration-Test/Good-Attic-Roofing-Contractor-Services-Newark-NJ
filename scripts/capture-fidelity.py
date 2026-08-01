from pathlib import Path
import subprocess
import sys
import time
from contextlib import contextmanager
from urllib.request import urlopen

from playwright.sync_api import sync_playwright


BASE_URL = "http://127.0.0.1:3105"
OUTPUT_DIR = Path("docs/design/qa-correction")


@contextmanager
def static_server():
    creation_flags = getattr(subprocess, "CREATE_NO_WINDOW", 0)
    process = subprocess.Popen(
        [
            sys.executable,
            "-m",
            "http.server",
            "3105",
            "--bind",
            "127.0.0.1",
            "--directory",
            "out",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        creationflags=creation_flags,
    )

    try:
        for _ in range(40):
            if process.poll() is not None:
                raise RuntimeError("Static QA server exited before becoming ready.")
            try:
                with urlopen(f"{BASE_URL}/", timeout=1) as response:
                    if response.status == 200:
                        break
            except OSError:
                time.sleep(0.25)
        else:
            raise TimeoutError("Static QA server did not become responsive.")

        yield
    finally:
        process.terminate()
        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait(timeout=5)


def settle(page):
    page.wait_for_load_state("networkidle")
    page.wait_for_function(
        """() => Array.from(document.images).every((image) => image.complete)"""
    )
    page.wait_for_timeout(500)


def navigate(page, url):
    page.goto(url, wait_until="domcontentloaded")


def assert_viewport(page, label):
    overflow = page.evaluate(
        """() => ({
            viewport: window.innerWidth,
            document: document.documentElement.scrollWidth,
            body: document.body.scrollWidth,
        })"""
    )
    if overflow["document"] > overflow["viewport"] or overflow["body"] > overflow["viewport"]:
        raise AssertionError(f"{label} has horizontal overflow: {overflow}")


def capture(page, path, label):
    settle(page)
    assert_viewport(page, label)
    page.screenshot(path=str(path), full_page=False)


def prepare_request(page):
    page.get_by_role("radio", name="Roofing").click()
    page.get_by_role("button", name="Continue").click()
    page.get_by_label("Name").fill("Jordan Lee")
    page.get_by_label("Phone").fill("973-555-0198")
    page.get_by_label("Email (optional)").fill("jordan@example.com")
    page.get_by_label("Preferred callback period").select_option("evening_4_8")
    page.get_by_label("What do you need help with?").fill(
        "There is a loose-looking shingle near the rear roof edge."
    )
    page.get_by_role("button", name="Review request").click()
    page.get_by_role("button", name="Prepare local summary").click()
    page.get_by_role(
        "heading", name="Request prepared—not sent or scheduled."
    ).wait_for()


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    errors = []

    with static_server(), sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)

        desktop = browser.new_page(viewport={"width": 1440, "height": 900})
        desktop.on(
            "console",
            lambda message: errors.append(f"console: {message.text}")
            if message.type == "error"
            else None,
        )
        desktop.on(
            "requestfailed",
            lambda request: errors.append(
                f"request failed: {request.url} {request.failure}"
            ),
        )
        navigate(desktop, f"{BASE_URL}/")
        capture(
            desktop,
            OUTPUT_DIR / "home-hero-desktop-1440x900.png",
            "desktop homepage hero",
        )

        services = browser.new_page(viewport={"width": 1440, "height": 1100})
        navigate(services, f"{BASE_URL}/")
        settle(services)
        services.locator(".service-section").evaluate(
            """element => {
                const header = document.querySelector('.site-header');
                window.scrollTo(0, element.offsetTop - (header?.offsetHeight ?? 0));
            }"""
        )
        services.wait_for_timeout(500)
        capture(
            services,
            OUTPUT_DIR / "home-services-reviews-desktop-1440x1100.png",
            "desktop services and reviews",
        )

        request = browser.new_page(viewport={"width": 1440, "height": 1000})
        navigate(request, f"{BASE_URL}/request/")
        settle(request)
        request.get_by_role("radio", name="Roofing").click()
        request.get_by_role("button", name="Continue").click()
        request.get_by_role("button", name="Review request").wait_for()
        capture(
            request,
            OUTPUT_DIR / "request-details-desktop-1440x1000.png",
            "desktop request details",
        )

        mobile_home = browser.new_page(viewport={"width": 390, "height": 844})
        navigate(mobile_home, f"{BASE_URL}/")
        capture(
            mobile_home,
            OUTPUT_DIR / "home-mobile-390x844.png",
            "mobile homepage",
        )

        mobile_request = browser.new_page(viewport={"width": 390, "height": 844})
        navigate(mobile_request, f"{BASE_URL}/request/")
        settle(mobile_request)
        prepare_request(mobile_request)
        capture(
            mobile_request,
            OUTPUT_DIR / "request-mobile-prepared-390x844.png",
            "mobile prepared request",
        )

        browser.close()

    if errors:
        raise AssertionError("Browser errors detected:\n" + "\n".join(errors))

    print(f"Captured five fidelity screenshots in {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
