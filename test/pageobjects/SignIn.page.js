import { $ } from '@wdio/globals'

class SignInPage {
    get firstName () {
        return $('android=new UiSelector().resourceId("firstName")');
    }
    get lastName () {
        return $('android=new UiSelector().resourceId("lastName")');
    }
    get phoneNumber () {
        return $('android=new UiSelector().resourceId("phone")');
    }
    get email () {
        return $('android=new UiSelector().resourceId("email")');
    }

    get password () {
    return ($('//android.widget.EditText[@resource-id="password"]'));
    }

    get passwordConfirmation () {
    return ($('//android.widget.EditText[@resource-id="repassword"]'));
    }

    get btnCreate () {
    return ($('//android.view.ViewGroup[@content-desc="Create"]'));
    }

    async SignInPage (firstName, lastName, phoneNumber, email, password, passwordConfirmation) {
        await this.firstName.setValue(firstName);
        await this.lastName.setValue(lastName);
        await this.phoneNumber.setValue(phoneNumber);
        await this.email.setValue(email);
        await this.password.setValue(password);
        await this.passwordConfirmation.setValue(passwordConfirmation);
        await this.btnCreate.click();
    }

}

export default new SignInPage();
