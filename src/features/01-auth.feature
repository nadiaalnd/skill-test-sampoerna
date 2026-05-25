Feature: Authentication

  # AUTH-001
  Scenario: Login with empty username
    Given I am on the login page
    When I enter password "secret_sauce" with empty username
    And I click the login button
    Then I should see the error "Epic sadface: Username is required"

  # AUTH-002
  Scenario: Login with empty password
    Given I am on the login page
    When I enter username "standard_user" with empty password
    And I click the login button
    Then I should see the error "Epic sadface: Password is required"

  # AUTH-003
  Scenario: Login with wrong password
    Given I am on the login page
    When I enter credentials "standard_user" and "wrongpass"
    And I click the login button
    Then I should see the error "Epic sadface: Username and password do not match any user in this service"

  # AUTH-004
  Scenario: Login with wrong username and wrong password
    Given I am on the login page
    When I enter credentials "invalid_user" and "invalid_pass"
    And I click the login button
    Then I should see the error "Epic sadface: Username and password do not match any user in this service"

  # AUTH-005
  Scenario: Direct URL access without session
    Given I have no active session
    When I navigate directly to "/inventory.html"
    Then I should be redirected to the login page
    And I should see the error "Epic sadface: You can only access '/inventory.html' when you are logged in."

  # AUTH-006
  Scenario: Login with problem_user
    Given I am on the login page
    When I enter credentials "problem_user" and "secret_sauce"
    And I click the login button
    Then I should be on the inventory page

  # AUTH-007
  Scenario: problem_user product images are broken
    Given I am logged in as "problem_user"
    When I inspect all product images on the inventory page
    Then all product images should have the same src attribute

  # AUTH-008
  Scenario: problem_user sort dropdown is non-functional
    Given I am logged in as "problem_user"
    When I record the current product order
    And I sort products by "za"
    Then the product order should remain unchanged

  # AUTH-009
  Scenario: Logout problem_user via hamburger menu
    Given I am logged in as "problem_user"
    When I open the hamburger menu and click "Logout"
    Then I should be redirected to the login page
    And navigating to "/inventory.html" redirects me to login

  # AUTH-010
  Scenario: Login with performance_glitch_user
    Given I am on the login page
    When I enter credentials "performance_glitch_user" and "secret_sauce"
    And I click the login button
    Then I should be on the inventory page

  # AUTH-011
  Scenario: Logout performance_glitch_user via hamburger menu
    Given I am logged in as "performance_glitch_user"
    When I open the hamburger menu and click "Logout"
    Then I should be redirected to the login page
    And navigating to "/inventory.html" redirects me to login

  # AUTH-012
  Scenario: Login with error_user
    Given I am on the login page
    When I enter credentials "error_user" and "secret_sauce"
    And I click the login button
    Then I should be on the inventory page

  # AUTH-013
  Scenario: error_user add to cart error behavior
    Given I am logged in as "error_user"
    When I click "Add to cart" on "Sauce Labs Backpack"
    Then the button for "Sauce Labs Backpack" should show "Remove"
    And the cart badge should show "1"

  # AUTH-014
  Scenario: Logout error_user via hamburger menu
    Given I am logged in as "error_user"
    When I open the hamburger menu and click "Logout"
    Then I should be redirected to the login page
    And navigating to "/inventory.html" redirects me to login

  # AUTH-015
  Scenario: Login with visual_user
    Given I am on the login page
    When I enter credentials "visual_user" and "secret_sauce"
    And I click the login button
    Then I should be on the inventory page

  # AUTH-016
  Scenario: visual_user layout visual regression check
    Given I am logged in as "visual_user"
    When I take a full-page screenshot of the inventory page
    Then the screenshot should differ from a standard_user baseline

  # AUTH-017
  Scenario: Logout visual_user via hamburger menu
    Given I am logged in as "visual_user"
    When I open the hamburger menu and click "Logout"
    Then I should be redirected to the login page
    And navigating to "/inventory.html" redirects me to login

  # AUTH-018
  Scenario: Login with locked_out_user
    Given I am on the login page
    When I enter credentials "locked_out_user" and "secret_sauce"
    And I click the login button
    Then I should see the error "Epic sadface: Sorry, this user has been locked out."

  # AUTH-019
  Scenario: Error message dismiss with X button
    Given I am on the login page
    And a login error is visible after entering credentials "locked_out_user" and "secret_sauce"
    When I click the error dismiss button
    Then the error message should not be visible

  # AUTH-020
  Scenario: Login with valid standard_user credentials
    Given I am on the login page
    When I enter credentials "standard_user" and "secret_sauce"
    And I click the login button
    Then I should be on the inventory page
