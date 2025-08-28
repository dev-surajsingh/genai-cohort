import "dotenv/config";
import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

import { chromium } from "playwright";

const browser = await chromium.launch({
  headless: false,
  chromiumSandbox: true,
  env: {},
  args: ["--disable-extensions", "--disable-file-system"],
});

const page = await browser.newPage();

//page.screenshot();
const takeScreenShot = tool({
  name: "take_screenshot",
  // return base64 image
});

// page.goto();
const openBrowser = tool({
  name: "open_browser",
  //
});

const openURL = tool({
  name: "open_url",
});

const clickOnScreen = tool({
  name: "click_screen",
});

const sendKeys = tool({
  name: "click_screen",
});

//double click, scroll

const websiteAutomationAgent = new Agent({
  name: "Website Automation Agent",
});
