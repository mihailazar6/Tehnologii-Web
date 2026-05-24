/**
 * Here you can add more routes as constant to be used for routing within the application.
 */
export enum AppRoute {
    Index = "/",
    Login = "/login",
    Register = "/register",
    Users = "/users",
    UserFiles = "/user-files",

    Feedback = "/feedback",

    // public
    Templates = "/templates",
    TemplateDetails = "/templates/:templateId",
    PreDesigned = "/predesigned",
    PreDesignedDetails = "/predesigned/:capId",

    // client
    MyCaps = "/my-caps",
    MyCapNew = "/my-caps/new",
    Cart = "/cart",
    Checkout = "/checkout",
    MyOrders = "/my-orders",
    OrderDetails = "/orders/:orderId",

    // admin
    AdminOrders = "/admin/orders",
    AdminTemplates = "/admin/templates",
    AdminPreDesigned = "/admin/predesigned",
    AdminFeedback = "/admin/feedback"
}
