package com.leave.app.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LeaveDecisionRequest {

    @NotBlank(message = "Status is required")
    private String status;
}
