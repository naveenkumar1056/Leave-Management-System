package com.leave.app.service.impl;

import com.leave.app.dto.request.LeaveRequest;
import com.leave.app.dto.response.LeaveResponse;
import com.leave.app.entity.Leave;
import com.leave.app.entity.LeaveStatus;
import com.leave.app.entity.User;
import com.leave.app.exception.ResourceNotFoundException;
import com.leave.app.repository.LeaveRepository;
import com.leave.app.repository.UserRepository;
import com.leave.app.service.LeaveService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class LeaveServiceImpl implements LeaveService {

    private final LeaveRepository leaveRepository;
    private final UserRepository userRepository;

    public LeaveServiceImpl(LeaveRepository leaveRepository, UserRepository userRepository) {
        this.leaveRepository = leaveRepository;
        this.userRepository = userRepository;
    }

    @Override
    public LeaveResponse applyLeave(LeaveRequest leaveRequest) {
        User user = userRepository.findById(leaveRequest.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + leaveRequest.getUserId()));

        if (leaveRequest.getEndDate().isBefore(leaveRequest.getStartDate())) {
            throw new IllegalArgumentException("End date cannot be before start date");
        }

        Leave leave = Leave.builder()
                .user(user)
                .leaveType(leaveRequest.getLeaveType())
                .startDate(leaveRequest.getStartDate())
                .endDate(leaveRequest.getEndDate())
                .reason(leaveRequest.getReason())
                .status(LeaveStatus.PENDING)
                .build();

        Leave savedLeave = leaveRepository.save(leave);
        return mapToLeaveResponse(savedLeave);
    }

    @Override
    public List<LeaveResponse> getLeaveHistory(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found with id: " + userId);
        }

        return leaveRepository.findByUserId(userId).stream()
                .map(this::mapToLeaveResponse)
                .collect(Collectors.toList());
    }

    @Override
    public LeaveResponse getLeave(Long id) {
        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found with id: " + id));
        return mapToLeaveResponse(leave);
    }

    private LeaveResponse mapToLeaveResponse(Leave leave) {
        return LeaveResponse.builder()
                .id(leave.getId())
                .employeeName(leave.getUser().getName())
                .leaveType(leave.getLeaveType())
                .startDate(leave.getStartDate())
                .endDate(leave.getEndDate())
                .reason(leave.getReason())
                .status(leave.getStatus().name())
                .build();
    }
}
