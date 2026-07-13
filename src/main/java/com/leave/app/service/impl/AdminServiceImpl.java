package com.leave.app.service.impl;

import com.leave.app.dto.response.LeaveResponse;
import com.leave.app.entity.Leave;
import com.leave.app.entity.LeaveStatus;
import com.leave.app.exception.ResourceNotFoundException;
import com.leave.app.repository.LeaveRepository;
import com.leave.app.service.AdminService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminServiceImpl implements AdminService {

    private final LeaveRepository leaveRepository;

    public AdminServiceImpl(LeaveRepository leaveRepository) {
        this.leaveRepository = leaveRepository;
    }

    @Override
    public List<LeaveResponse> getAllLeaves() {
        return leaveRepository.findAll().stream()
                .map(this::mapToLeaveResponse)
                .collect(Collectors.toList());
    }

    @Override
    public LeaveResponse approveLeave(Long id) {
        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found with id: " + id));

        if (leave.getStatus() != LeaveStatus.PENDING) {
            throw new IllegalArgumentException("Leave has already been " + leave.getStatus().name().toLowerCase());
        }

        leave.setStatus(LeaveStatus.APPROVED);
        Leave updatedLeave = leaveRepository.save(leave);
        return mapToLeaveResponse(updatedLeave);
    }

    @Override
    public LeaveResponse rejectLeave(Long id) {
        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found with id: " + id));

        if (leave.getStatus() != LeaveStatus.PENDING) {
            throw new IllegalArgumentException("Leave has already been " + leave.getStatus().name().toLowerCase());
        }

        leave.setStatus(LeaveStatus.REJECTED);
        Leave updatedLeave = leaveRepository.save(leave);
        return mapToLeaveResponse(updatedLeave);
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
