package com.brainserve.opshub.identity;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/account-requests")
public class AccountRequestController {
  private final AccountRequestService service;
  public AccountRequestController(AccountRequestService service){this.service=service;}

  public record CreateRequest(@Email String email,@NotBlank String fullName,@NotNull Role role,String organizationId){}
  public record AssignRequest(@NotNull UUID departmentId){}
  public record ApproveRequest(@NotNull UUID approverId){}

  @PostMapping
  public ResponseEntity<AccountRequest> create(@Valid @RequestBody CreateRequest req) {
    return ResponseEntity.accepted().body(service.request(req.organizationId(),req.email(),req.fullName(),req.role()));
  }
  @PostMapping("/{id}/department")
  public AccountRequest department(@PathVariable UUID id,@Valid @RequestBody AssignRequest req){return service.assignDepartment(id,req.departmentId());}
  @PostMapping("/{id}/approve")
  public AccountRequest approve(@PathVariable UUID id,@Valid @RequestBody ApproveRequest req){return service.approve(id,req.approverId());}
}
