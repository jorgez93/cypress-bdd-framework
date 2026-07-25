Feature: PetStore User REST API Tests

  Scenario Outline: Full CRUD lifecycle for a PetStore User
    Given I create a new user with username "<username>", firstName "<firstName>", lastName "<lastName>", email "<email>", and password "<password>"
    Then the user created with username "<username>" should exist
    When I update the user "<username>" with new firstName "<newFirstName>" and email "<newEmail>"
    Then the user "<username>" should reflect the updated firstName "<newFirstName>" and email "<newEmail>"
    When I delete the user "<username>"
    Then the user "<username>" should no longer exist

    Examples:
      | username | firstName | lastName | email            | password | newFirstName | newEmail               |
      | qauser01 | Juan      | Perez    | juan@test.com    | pass1234 | Juan Carlos  | juancarlos@test.com    |