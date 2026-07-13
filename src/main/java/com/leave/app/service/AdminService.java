package com.leave.app.service;

import com.leave.app.dto.response.LeaveResponse;

import java.util.List;

public interface AdminService {

    List<LeaveResponse> getAllLeaves();

    LeaveResponse approveLeave(Long id);

    LeaveResponse rejectLeave(Long id);
}
