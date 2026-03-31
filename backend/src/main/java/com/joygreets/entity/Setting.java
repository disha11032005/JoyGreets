package com.joygreets.entity;

import jakarta.persistence.*;
import java.time.LocalTime;

@Entity
@Table(name = "tblsetting")
public class Setting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Id")
    private int id;

    @Column(name = "Self_Notified")
    private boolean selfNotified;

    @Column(name = "Sheduler_Time")
    private LocalTime schedulerTime;

    @Column(name = "Scheduler_TimeZone")
    private String schedulerTimeZone;

    @Column(name = "UserId")
    private int userId;

    @Column(name = "UserRole")
    private int userRole;

    // Getters and Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public boolean isSelfNotified() {
        return selfNotified;
    }

    public void setSelfNotified(boolean selfNotified) {
        this.selfNotified = selfNotified;
    }

    public LocalTime getSchedulerTime() {
        return schedulerTime;
    }

    public void setSchedulerTime(LocalTime schedulerTime) {
        this.schedulerTime = schedulerTime;
    }

    public String getSchedulerTimeZone() {
        return schedulerTimeZone;
    }

    public void setSchedulerTimeZone(String schedulerTimeZone) {
        this.schedulerTimeZone = schedulerTimeZone;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public int getUserRole() {
        return userRole;
    }

    public void setUserRole(int userRole) {
        this.userRole = userRole;
    }
}
