import { $ } from '@wdio/globals'

class HomePage {
    async openMenu (profile) {

        await $(`android=new UiSelector().text("Profile")`).click();
        await $(`android=new UiSelector().text("Sign up")`).click();
    }

}

export default new HomePage();
