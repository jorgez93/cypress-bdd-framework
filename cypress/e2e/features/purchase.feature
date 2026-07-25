Feature: Demoblaze Checkout Flow

  Scenario Outline: Completing a purchase with two items
    Given the user selects the category "<category_1>" and adds "<product_1>" to the cart
    And the user selects the category "<category_2>" and adds "<product_2>" to the cart
    And the user is on the shopping cart page
    When the user completes the checkout form with name "<name>", country "<country>", city "<city>", card "<card>", month "<month>", and year "<year>"
    Then the purchase completes successfully with the message "<confirmation_message>"

    Examples:
      | category_1 | product_1        | category_2 | product_2 | name     | country | city       | card             | month    | year | confirmation_message         |
      | Phones     | Nokia lumia 1520 | Phones     | Nexus 6   | John Doe | Ecuador | Portoviejo | 1234567890123456 | December | 2026 | Thank you for your purchase! |