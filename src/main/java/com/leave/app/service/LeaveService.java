package com.leave.app.service;

import com.leave.app.dto.request.LeaveRequest;
import com.leave.app.dto.response.LeaveResponse;

import java.util.List;

public interface LeaveService {

    LeaveResponse applyLeave(LeaveRequest leaveRequest);

    List<LeaveResponse> getLeaveHistory(Long userId);

    LeaveResponse getLeave(Long id);
}
