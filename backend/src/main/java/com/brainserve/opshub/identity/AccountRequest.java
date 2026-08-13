package com.brainserve.opshub.identity;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name="account_requests",
  indexes={@Index(name="ix_account_requests_status", columnList="status"),
           @Index(name="ix_account_requests_department", columnList="department_id")})
public class AccountRequest {
  @Id @GeneratedValue(strategy=GenerationType.UUID)
  private UUID id;
  @Column(nullable=false) private String organizationId;
  @Column(nullable=false) private String email;
  @Column(nullable=false) private String fullName;
  @Enumerated(EnumType.STRING) @Column(nullable=false) private Role requestedRole;
  private UUID departmentId;
  @Enumerated(EnumType.STRING) @Column(nullable=false) private AccountRequestStatus status = AccountRequestStatus.PENDING;
  private UUID approverId;
  private Instant approvedAt;
  private Instant createdAt = Instant.now();

  protected AccountRequest() {}
  public AccountRequest(String organizationId, String email, String fullName, Role role) {
    this.organizationId=organizationId; this.email=email; this.fullName=fullName; this.requestedRole=role;
  }
  public UUID getId(){return id;} public String getOrganizationId(){return organizationId;}
  public String getEmail(){return email;} public String getFullName(){return fullName;}
  public Role getRequestedRole(){return requestedRole;} public UUID getDepartmentId(){return departmentId;}
  public AccountRequestStatus getStatus(){return status;}
  public void assignDepartment(UUID departmentId){this.departmentId=departmentId; this.status=AccountRequestStatus.DEPARTMENT_ASSIGNED;}
  public void approve(UUID approverId){if(departmentId==null) throw new IllegalStateException("Department is required"); this.approverId=approverId; this.approvedAt=Instant.now(); this.status=AccountRequestStatus.APPROVED;}
}
