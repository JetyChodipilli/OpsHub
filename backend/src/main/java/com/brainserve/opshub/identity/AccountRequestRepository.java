package com.brainserve.opshub.identity;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;
import java.util.List;

public interface AccountRequestRepository extends JpaRepository<AccountRequest, UUID> {
  List<AccountRequest> findByOrganizationIdAndStatus(String organizationId, AccountRequestStatus status);
  List<AccountRequest> findByOrganizationIdAndDepartmentId(String organizationId, UUID departmentId);
}
