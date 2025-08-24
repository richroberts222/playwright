const {LoginPage} = require('./LoginPage');
const {Dashboard} = require('./Dashboard');
const {Cart} = require('./Cart');
const {Checkout} = require('./Checkout');
const {Thankyou} = require('./Thankyou');
const {Orders} = require('./Orders');
const {OrderDetails} = require('./OrderDetails');

class POManager
{
        constructor(page)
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