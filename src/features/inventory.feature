Feature: Inventory and Product List

  # INV-001
  Scenario: Inventory page displays 6 products
    Given I am logged in as "standard_user"
    When I am on the inventory page
    Then I should see exactly 6 product cards

  # INV-002
  Scenario: Sort products by Name A to Z
    Given I am logged in as "standard_user"
    When I sort products by "az"
    Then the first product should be "Sauce Labs Backpack"
    And the last product should be "Test.allTheThings() T-Shirt (Red)"

  # INV-003
  Scenario: Sort products by Name Z to A
    Given I am logged in as "standard_user"
    When I sort products by "za"
    Then the first product should be "Test.allTheThings() T-Shirt (Red)"
    And the last product should be "Sauce Labs Backpack"

  # INV-004
  Scenario: Sort products by Price Low to High
    Given I am logged in as "standard_user"
    When I sort products by "lohi"
    Then product prices should be sorted in ascending order

  # INV-005
  Scenario: Sort products by Price High to Low
    Given I am logged in as "standard_user"
    When I sort products by "hilo"
    Then product prices should be sorted in descending order

  # INV-006
  Scenario: Add single product to cart from inventory
    Given I am logged in as "standard_user"
    When I click "Add to cart" on "Sauce Labs Backpack"
    Then the cart badge should show "1"
    And the button for "Sauce Labs Backpack" should show "Remove"

  # INV-007
  Scenario: Remove product from cart via inventory page
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Backpack" to the cart
    When I click "Remove" on "Sauce Labs Backpack"
    Then the button for "Sauce Labs Backpack" should show "Add to cart"
    And the cart badge should not be visible
