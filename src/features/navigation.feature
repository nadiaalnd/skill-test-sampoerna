Feature: Navigation and Menu

  # NAV-001
  Scenario: Hamburger menu opens and closes
    Given I am logged in as "standard_user"
    When I open the hamburger menu
    Then the menu should show "All Items"
    And the menu should show "About"
    And the menu should show "Logout"
    And the menu should show "Reset App State"
    When I close the hamburger menu
    Then the menu should not be visible

  # NAV-002
  Scenario: Reset App State clears cart
    Given I am logged in as "standard_user"
    And I have 3 items in the cart
    When I open the hamburger menu and click "Reset App State"
    And I reload the page
    Then the cart badge should not be visible
    And the button for "Sauce Labs Backpack" should show "Add to cart"

  # NAV-003
  Scenario: All Items menu link navigates to inventory
    Given I am logged in as "standard_user"
    And I am on the cart page
    When I open the hamburger menu and click "All Items"
    Then I should be on the inventory page
    And I should see exactly 6 product cards

  # NAV-004
  Scenario: About link navigates to Sauce Labs site
    Given I am logged in as "standard_user"
    When I open the hamburger menu and click "About"
    Then I should be on the Sauce Labs website

  # NAV-005
  @skip
  Scenario: Session auto-expiry after 10 minutes
    Given I am logged in as "standard_user"
    When the session has been idle for 10 minutes
    And I navigate directly to "/inventory.html"
    Then I should be redirected to the login page
