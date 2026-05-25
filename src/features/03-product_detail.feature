Feature: Product Detail Page

  # PDP-001
  Scenario: Navigate to product detail from inventory
    Given I am logged in as "standard_user"
    When I click on the product name "Sauce Labs Backpack"
    Then I should be on the product detail page
    And the URL should contain "inventory-item.html"

  # PDP-002
  Scenario: Product detail page shows correct information
    Given I am logged in as "standard_user"
    And I am on the detail page for "Sauce Labs Backpack"
    Then the product name should be "Sauce Labs Backpack"
    And the product price should be "$29.99"
    And the product image should be visible
    And the "Add to cart" button should be visible
    And the "Back to products" link should be visible

  # PDP-003
  Scenario: Add product to cart from detail page
    Given I am logged in as "standard_user"
    And I am on the detail page for "Sauce Labs Backpack"
    When I click "Add to cart" on the detail page
    Then the cart badge should show "1"
    And the action button on detail page should show "Remove"

  # PDP-004
  Scenario: Remove product from cart on detail page
    Given I am logged in as "standard_user"
    And I am on the detail page for "Sauce Labs Backpack"
    And I have added the product to cart from the detail page
    When I click "Remove" on the detail page
    Then the cart badge should not be visible
    And the action button on detail page should show "Add to cart"

  # PDP-005
  Scenario: Back to products navigation
    Given I am logged in as "standard_user"
    And I am on the detail page for "Sauce Labs Backpack"
    When I click "Back to products"
    Then I should be on the inventory page
    And I should see exactly 6 product cards

  # PDP-006
  Scenario: Navigate to detail page via direct URL
    Given I am logged in as "standard_user"
    When I navigate directly to "/inventory-item.html?id=4"
    Then the product name should be "Sauce Labs Backpack"
    And the product price should be "$29.99"
