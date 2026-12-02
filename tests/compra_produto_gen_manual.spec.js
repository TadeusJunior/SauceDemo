//Importando bibliotecas
import{test, expect} from '@playwright/test';

test('Compra de produto - Cenario positivo', async({ page }) => {

    //Acessar o site
    await page.goto('https://www.saucedemo.com/');

    //Clica no campo de usuario e digita o usuario
    await page.locator('[data-test="username"]').fill('standard_user');
    //Clica no campo de senha e digita a senha
    await page.locator('[data-test="password"]').fill('secret_sauce');
    //Clica no botão de fazer login
    await page.locator('[data-test="login-button"]').click();

    //Seleciona um produto
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();

    //Clicar sobre o icone de carrinho
    await page.locator('[data-test="shopping-cart-link"]').click();

    //Ir para etapa final da compra
    await page.locator('[id="checkout"]').click();

    //Digitar o nome 
    await page.locator('[id="first-name"]').fill('José Tadeus');

    //Digitar sobrenome
    await page.locator('[id="last-name"]').fill('Gomes Landim Júnior');

    //Digitar código postal 
    await page.locator('[data-test="postalCode"]').fill('04877-110');

    //Enviar dados de informações pessoais
    await page.locator('[data-test="continue"]').click();

    //Validação do segundo checkout 
    await expect(page).toHaveURL(/checkout-step-two/);

    //Finalização do pedido 
    await page.locator('[id="finish"]').click();

    //Validar se obtivemos exito na finalização do pedido 
    await expect(page.locator('h2').toHaveText,('Thank you for your order!'));
});
