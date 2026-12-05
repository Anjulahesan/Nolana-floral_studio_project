describe("Nolana E2E Test", () => {
  it("tests Nolana E2E Test", () => {
    cy.viewport(1341, 911);
    cy.visit("http://localhost:5173/");
    cy.get("a.MuiButton-contained").click();
    cy.get("main a:nth-of-type(2) > span").click();
    cy.get("main a:nth-of-type(3) > span").click();
    cy.get("div.css-1t6c9ts > a.css-r1hkk-MuiButtonBase-root-MuiButton-root").click();
    cy.get("main > div > div.MuiGrid-root > div:nth-of-type(1) p.MuiTypography-body2").click();
    cy.get("div.MuiCardContent-root").click();
    cy.get("div.MuiStack-root > button").click();
    cy.get("[data-testid='ShoppingCartOutlinedIcon']").click();
    cy.get("a.MuiButton-contained").click();
    cy.get("#\\:rap\\:").type("test@example.com");
    cy.get("#\\:rar\\:").click();
    cy.get("#\\:rar\\:").type("test@");
    cy.get("#\\:rar\\:").type("test@123");
    cy.get("main button").click();
    cy.get("main button").click();
    cy.get("h6:nth-of-type(2)").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGBHBIBJBKBLBMBNBOBPBQAQBRBSBTB
