Feature: Checkout Flow

  # CHK-001
  Scenario: Cancel checkout step 1 and return to cart
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I am on the checkout step 1 page
    When I click "Cancel" on checkout step 1
    Then I should be on the cart page
    And the cart should contain 1 items

  # CHK-002
  Scenario: Checkout Step 1 empty first name
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I am on the checkout step 1 page
    When I fill checkout form with "" and "Doe" and "12345"
    And I click "Continue" on checkout step 1
    Then I should see checkout error "Error: First Name is required"

  # CHK-003
  Scenario: Checkout Step 1 empty last name
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I am on the checkout step 1 page
    When I fill checkout form with "John" and "" and "12345"
    And I click "Continue" on checkout step 1
    Then I should see checkout error "Error: Last Name is required"

  # CHK-004
  Scenario: Checkout Step 1 empty zip code
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I am on the checkout step 1 page
    When I fill checkout form with "John" and "Doe" and ""
    And I click "Continue" on checkout step 1
    Then I should see checkout error "Error: Postal Code is required"

  # CHK-005
  Scenario: Complete checkout step 1 with valid data
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I am on the checkout step 1 page
    When I fill checkout form with "John" and "Doe" and "12345"
    And I click "Continue" on checkout step 1
    Then I should be on the checkout step 2 page

  # CHK-006
  Scenario: Checkout Step 2 verify single item price calculation
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I have completed checkout step 1 with "John" and "Doe" and "12345"
    When I observe the price summary
    Then the subtotal should be 15.99
    And the tax should be 1.28
    And the total should be 17.27

  # CHK-007
  Scenario: Cancel on checkout step 2 and return to inventory
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I have completed checkout step 1 with "John" and "Doe" and "12345"
    When I click "Cancel" on checkout step 2
    Then I should be on the inventory page
    And the cart badge should show "1"

  # CHK-008
  Scenario: Add additional product to cart from inventory
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    When I click "Add to cart" on "Sauce Labs Backpack"
    Then the cart badge should show "2"
    And the button for "Sauce Labs Backpack" should show "Remove"

  # CHK-009
  Scenario: Checkout Step 2 multiple items price sum validation
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Backpack" to the cart
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I have completed checkout step 1 with "John" and "Doe" and "12345"
    When I observe the price summary
    Then the subtotal should be 45.98
    And the tax should be 3.68
    And the total should be 49.66

  # CHK-010
  Scenario: Complete order and verify confirmation page
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Backpack" to the cart
    And I have added "Sauce Labs Bolt T-Shirt" to the cart
    And I have completed checkout step 1 with "John" and "Doe" and "12345"
    When I click "Finish" on checkout step 2
    Then I should be on the order confirmation page
    And the confirmation message should be "Thank you for your order!"
    And the "Back Home" button should be visible

  # CHK-011
  Scenario: Back Home after order confirmation resets cart
    Given I am logged in as "standard_user"
    And I have placed a complete order
    When I click "Back Home" on the confirmation page
    Then I should be on the inventory page
    And the cart badge should not be visible
