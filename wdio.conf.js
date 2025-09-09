export const config = {
    user: 'oauth-cleber.santos.almeida-404a2',
    key: '28716244-0206-4488-afc3-82a4fc564c20',
    hostname: 'ondemand.us-west-1.saucelabs.com',
    port: 443,
    baseUrl: 'wd/hub',

    specs: [
        './test/specs/**/*.js'
    ],

    maxInstances: 1,

    capabilities: [
          
        {   
        platformName: 'Android',
        'appium:app': 'storage:filename=ebacshop.aab', 
        'appium:deviceName': 'Android GoogleAPI Emulator',
        'appium:platformVersion': '15.0',
        'appium:automationName': 'UiAutomator2',
        'sauce:options': {
                appiumVersion: '2.11.0',
                build: 'appium-build-teste-ebacshop',
                name: 'Ebac Shop TESTE-Device',
                deviceOrientation: 'PORTRAIT',

            },
        },

    ],
    logLevel: 'info',

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    framework: 'mocha',

    reporters: ['spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }]],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    afterTest: async function (test, context, { error, result, duration, passed, retries }) {

        await driver.takeScreenshot();

    },
}
