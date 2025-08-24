import {Page, Locator, expect}  from "@playwright/test";
import {LoginPage} from './LoginPage';
import {Dashboard} from './Dashboard';
import {Cart} from './Cart';
import {Checkout} from './Checkout';
import {Thankyou} from './Thankyou';
import {Orders} from './Orders';
import {OrderDetails} from './OrderDetails';

export class POManager
{
        page: Page;
        LoginPage: LoginPage;
        Dashboard: Dashboard;
        Cart: Cart;
        Checkout: Checkout;
        Thankyou: Thankyou;
        Orders: Orders;
        OrderDetails: OrderDetails;

        constructor(page: Page)
        {
            this.page = page;
            this.LoginPage = new LoginPage(this.page);
            this.Dashboard = new Dashboard(this.page);
            this.Cart = new Cart(this.page);
            this.Checkout = new Checkout(this.page);
            this.Thankyou = new Thankyou(this.page);
            this.Orders = new Orders(this.page);
            this.OrderDetails = new OrderDetails(this.page);
        }

        getLoginPage()
        {
            return this.LoginPage;
        }

        getDashboardPage()
        {
            return this.Dashboard;
        }

        getCartPage()
        {
            return this.Cart;
        }

        getCheckoutPage()
        {
            return this.Checkout;
        }

        getThankyouPage()
        {
            return this.Thankyou;
        }

        getOrdersPage()
        {
            return this.Orders;
        }

        getOrderDetailsPage()
        {
            return this.OrderDetails;
        }
}
module.exports = {POManager}