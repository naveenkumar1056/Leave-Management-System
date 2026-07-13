package com.leave.app.controller;

import com.leave.app.dto.request.LeaveRequest;
import com.leave.app.dto.response.LeaveResponse;
import com.leave.app.service.LeaveService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    @PostMapping
    public ResponseEntity<LeaveResponse> applyLeave(@Valid @RequestBody LeaveRequest leaveRequest) {
        LeaveResponse response = leaveService.applyLeave(leaveRequest);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/my/{userId}")
    public ResponseEntity<List<LeaveResponse>> getLeaveHistory(@PathVariable Long userId) {
        List<LeaveResponse> responses = leaveService.getLeaveHistory(userId);
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeaveResponse> getLeave(@PathVariable Long id) {
        LeaveResponse response = leaveService.getLeave(id);
        return ResponseEntity.ok(response);
    }
}
