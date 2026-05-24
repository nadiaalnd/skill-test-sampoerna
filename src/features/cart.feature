Feature: Shopping Cart

  # CART-001
  Scenario: Open empty cart
    Given I am logged in as "standard_user"
    When I click the cart icon
    Then I should be on the cart page
    And the cart should be empty
    And the "Continue Shopping" button should be visible
    And the "Checkout" button should be visible

  # CART-002
  Scenario: Back to inventory from empty cart
    Given I am logged in as "standard_user"
    And I am on the empty cart page
    When I click "Continue Shopping"
    Then I should be on the inventory page
    And the cart badge should not be visible

  # CART-003
  Scenario: Add single product to cart from inventory
    Given I am logged in as "standard_user"
    When I click "Add to cart" on "Sauce Labs Backpack"
    Then the cart badge should show "1"
    And the button for "Sauce Labs Backpack" should show "Remove"

  # CART-004
  Scenario: Continue shopping from cart with item
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Backpack" to the cart
    And I am on the cart page
    When I click "Continue Shopping"
    Then I should be on the inventory page
    And the cart badge should show "1"

  # CART-005
  Scenario: Add multiple products to cart
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Backpack" to the cart
    When I click "Add to cart" on "Sauce Labs Bolt T-Shirt"
    And I click "Add to cart" on "Sauce Labs Onesie"
    Then the cart badge should show "3"
    And the button for "Sauce Labs Bolt T-Shirt" should show "Remove"
    And the button for "Sauce Labs Onesie" should show "Remove"

  # CART-006
  Scenario: Cart count persists across page navigation
    Given I am logged in as "standard_user"
    And I have 3 items in the cart
    When I navigate to the detail page of "Sauce Labs Backpack"
    And I click "Back to products"
    And I click the cart icon
    Then the cart badge should show "3"
    And the cart should contain 3 items

  # CART-007
  Scenario: Cart badge persists after page refresh
    Given I am logged in as "standard_user"
    And I have 3 items in the cart
    When I reload the page
    Then the cart badge should show "3"

  # CART-008
  Scenario: Cart page shows correct items
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Backpack" to the cart
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I have added "Sauce Labs Onesie" to the cart
    When I click the cart icon
    Then the cart should contain 3 items
    And the "Checkout" button should be visible
    And the "Continue Shopping" button should be visible

  # CART-009
  Scenario: Remove items from cart page
    Given I am logged in as "standard_user"
    And I have 3 items in the cart
    And I am on the cart page
    When I remove "Sauce Labs Backpack" from the cart page
    And I remove "Sauce Labs Onesie" from the cart page
    Then the cart should contain 1 items
    And the cart badge should show "1"

  # CART-010
  Scenario: Proceed to checkout from cart
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I am on the cart page
    When I click "Checkout"
    Then I should be on the checkout step 1 page
