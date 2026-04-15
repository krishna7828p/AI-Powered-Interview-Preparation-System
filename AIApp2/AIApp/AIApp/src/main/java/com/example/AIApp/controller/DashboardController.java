package com.example.AIApp.controller;

import com.example.AIApp.dto.DashboardDTO;
import com.example.AIApp.entity.User;
import com.example.AIApp.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class DashboardController {
    @Autowired
   private DashboardService dashboardService;

    @GetMapping("/dashboard")
    public DashboardDTO getDashboard(
            @RequestParam Long userId,
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam(defaultValue = "all") String topic
    ) {
        return dashboardService.getDashboardDto(
                userId, page, size, topic
        );
    }

}
