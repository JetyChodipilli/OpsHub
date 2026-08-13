package com.brainserve.opshub.identity;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
public class AccountRequestService {
  private final AccountRequestRepository repository;
  public AccountRequestService(AccountRequestRepository repository) { this.repository=repository; }

  @Transactional
  public AccountRequest request(String organizationId, String email, String name, Role role) {
    ApprovalPolicy.approverFor(role);
    return repository.save(new AccountRequest(organizationId,email,name,role));
  }

  @Transactional
  public AccountRequest assignDepartment(UUID requestId, UUID departmentId) {
    AccountRequest r=repository.findById(requestId).orElseThrow();
    r.assignDepartment(departmentId); return r;
  }

  @Transactional
  public AccountRequest approve(UUID requestId, UUID approverId) {
    AccountRequest r=repository.findById(requestId).orElseThrow();
    r.approve(approverId); return r;
  }
}
