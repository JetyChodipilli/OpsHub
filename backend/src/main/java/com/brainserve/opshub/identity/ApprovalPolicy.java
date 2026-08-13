package com.brainserve.opshub.identity;

public final class ApprovalPolicy {
  private ApprovalPolicy() {}

  public static Role approverFor(Role requestedRole) {
    return switch (requestedRole) {
      case EMPLOYEE, TEAM_LEAD -> Role.HR;
      case HR -> Role.MANAGER;
      case MANAGER -> Role.CEO;
      case CEO, SYSTEM_ADMIN -> throw new IllegalArgumentException("Bootstrap roles cannot be publicly requested");
    };
  }

  public static boolean canExplicitlyCreate(Role actor, Role requested) {
    return switch (actor) {
      case SYSTEM_ADMIN -> requested != Role.SYSTEM_ADMIN;
      case CEO -> requested == Role.HR || requested == Role.MANAGER || requested == Role.TEAM_LEAD;
      case HR -> requested == Role.EMPLOYEE;
      default -> false;
    };
  }
}
