package com.leave.app.controller;

import com.leave.app.dto.response.LeaveResponse;
import com.leave.app.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/leaves")
    public ResponseEntity<List<LeaveResponse>> getAllLeaves() {
        List<LeaveResponse> responses = adminService.getAllLeaves();
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/leaves/{id}/approve")
    public ResponseEntity<LeaveResponse> approveLeave(@PathVariable Long id) {
        LeaveResponse response = adminService.approveLeave(id);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/leaves/{id}/reject")
    public ResponseEntity<LeaveResponse> rejectLeave(@PathVariable Long id) {
        LeaveResponse response = adminService.rejectLeave(id);
        return ResponseEntity.ok(response);
    }
}
