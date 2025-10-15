import os
import time
from datetime import date
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

import shutil
import fileinput
import datetime

# URL of the page containing the chart
urls = [
    {
        "name": "fear_and_greed.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/bitcoin-fear-and-greed-index/",
        "id": "ss-target"
    },
    {
        "name": "pi-cycle-top-indicator.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/pi-cycle-top-indicator/",
        "id": "ss-target"
    },
    {
        "name": "altcoin-season-index.png",
        "link": "https://www.blockchaincenter.net/en/altcoin-season-index/",
        "id": "chart"
    },
    {
        "name": "addresses-greater-than-1000-btc.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/addresses-greater-than-1000-btc/",
        "id": "ss-target"
    },
    {
        "name": "addresses-greater-than-100-btc.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/addresses-greater-than-100-btc/",
        "id": "ss-target"
    },
    {
        "name": "addresses-greater-than-10-btc.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/addresses-greater-than-10-btc/",
        "id": "ss-target"
    },
    {
        "name": "bitcoin-active-addresses.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/bitcoin-active-addresses/",
        "id": "ss-target"
    },
    {
        "name": "mvrv-zscore.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/mvrv-zscore/",
        "id": "ss-target"
    },
    {
        "name": "rhodl-ratio.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/rhodl-ratio/",
        "id": "ss-target"
    },
    {
        "name": "relative-unrealized-profit--loss.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/relative-unrealized-profit--loss/",
        "id": "ss-target"
    },
    {
        "name": "long-term-holder-supply.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/long-term-holder-supply/",
        "id": "ss-target"
    },
    {
        "name": "short-term-holder-supply.png",
        "link": "https://www.bitcoinmagazinepro.com/charts/short-term-holder-supply/",
        "id": "ss-target"
    }
]


# Create screenshots directory if it doesn't exist
# Get current date in yyyy-mm-dd format
current_date = date.today().strftime("%Y-%m-%d")
os.makedirs(f"./screenshots/screenshots_{current_date}", exist_ok=True)

# Set up Chrome options
chrome_options = Options()
chrome_options.add_argument("--headless")  # Run in headless mode (no GUI)
chrome_options.add_argument("--window-size=1920,1080")  # Set window size

# Set up the Chrome WebDriver
service = Service(ChromeDriverManager().install())
driver = webdriver.Chrome(service=service, options=chrome_options)

try:
    for url in urls:
        # Navigate to the URL
        driver.get(url['link'])

        # Wait for the chart to load (adjust the timeout as needed)
        chart_element = WebDriverWait(driver, 20).until(
            EC.presence_of_element_located((By.ID, url['id']))
        )

        time.sleep(10)

        # Capture screenshot of the chart
        chart_element.screenshot(f"./screenshots/screenshots_{current_date}/{url['name']}")

        print(f"Screenshot saved successfully in {url['name']}")

    #Delete the old files
    public_screenshots = "./public/screenshots"
    for file in os.listdir(public_screenshots):
        file_path = os.path.join(public_screenshots, file)
        if os.path.isfile(file_path):
            os.remove(file_path)

    #move the new screenshots over
    source_folder = f"./screenshots_{current_date}"
    print(f"{source_folder}")
    destination_folder = "./public/screenshots"

    for file in os.listdir(source_folder):
        source_file = os.path.join(source_folder, file)
        destination_file = os.path.join(destination_folder, file)
        shutil.move(source_file, destination_file)

    config_file = "nuxt.config.ts"
    with fileinput.input(config_file, inplace=True) as file:
        for line in file:
            if "LAST_UPDATED_SCREENSHOTS:" in line:
                print(f'LAST_UPDATED_SCREENSHOTS: "{current_date}",')
            else:
                print(line, end='')
except Exception as e:
    print(f"An error occurred: {str(e)}")

finally:
    # Close the browser
    driver.quit()
