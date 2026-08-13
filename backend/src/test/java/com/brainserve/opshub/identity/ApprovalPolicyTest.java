package com.brainserve.opshub.identity;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ApprovalPolicyTest {
  @Test void employeeAndLeadGoToHr() {
    assertEquals(Role.HR, ApprovalPolicy.approverFor(Role.EMPLOYEE));
    assertEquals(Role.HR, ApprovalPolicy.approverFor(Role.TEAM_LEAD));
  }
  @Test void hrGoesToManager() {
    assertEquals(Role.MANAGER, ApprovalPolicy.approverFor(Role.HR));
  }
  @Test void managerGoesToCeo() {
    assertEquals(Role.CEO, ApprovalPolicy.approverFor(Role.MANAGER));
  }
  @Test void bootstrapRolesCannotBePublic() {
    assertThrows(IllegalArgumentException.class, () -> ApprovalPolicy.approverFor(Role.CEO));
    assertThrows(IllegalArgumentException.class, () -> ApprovalPolicy.approverFor(Role.SYSTEM_ADMIN));
  }
  @Test void explicitCreationCapabilities() {
    assertTrue(ApprovalPolicy.canExplicitlyCreate(Role.CEO, Role.MANAGER));
    assertTrue(ApprovalPolicy.canExplicitlyCreate(Role.CEO, Role.HR));
    assertTrue(ApprovalPolicy.canExplicitlyCreate(Role.CEO, Role.TEAM_LEAD));
    assertTrue(ApprovalPolicy.canExplicitlyCreate(Role.HR, Role.EMPLOYEE));
    assertFalse(ApprovalPolicy.canExplicitlyCreate(Role.EMPLOYEE, Role.MANAGER));
  }
}
