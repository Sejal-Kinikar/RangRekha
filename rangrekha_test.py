
from selenium import webdriver
import time

# Test 1: Homepage Testing
driver = webdriver.Chrome()

try:
    driver.maximize_window()

    # Open Rang Rekha website
    driver.get("http://localhost:3001")

    time.sleep(3)

    # Check page title
    print("Website Title:", driver.title)

    if "Rang Rekha" in driver.title:
        print("TEST 1 PASSED: Homepage opened successfully")
    else:
        print("TEST 1 FAILED: Homepage title not found")

    # Check current URL
    print("Website URL:", driver.current_url)

finally:
    driver.quit()
