import { expect, driver } from '@wdio/globals'

import homePage from '../pageobjects/home.page.js'
import signInPage from '../pageobjects/SignIn.page.js'  
import profilePage from '../pageobjects/profile.page.js'

describe('My account creation', () => {
    it('should create an account successfully', async () => {
        await homePage.openMenu('profile')
        await signInPage.SignInPage('Validando', 'SuiteDeCadastro', '11987654321', 'suite@cadastro.com.br', '123456', '123456')
        await homePage.openMenu('profile')
        expect((await profilePage.profileName('Validando')).isDisplayed()).toBeTruthy()

    });
})
