package com.example.AIApp.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AnalyzeInDTO {
    @NotNull
    private Long questionId;
    @NotNull
    private Long userId;
    @NotNull
    private String question;
    @NotNull
    private String answer;
}
