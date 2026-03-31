package com.joygreets.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tblreports")
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Id")
    private int id;

    @Column(name = "UserId")
    private int userId;

    @Column(name = "PersonId")
    private int personId;

    @Column(name = "WasDelivered")
    private boolean wasDelivered;

    @Column(name = "WasSentViaWhatsApp")
    private boolean wasSentViaWhatsApp;

    @Column(name = "WasSentViaEmail")
    private boolean wasSentViaEmail;

    @Column(name = "SentByScheduler")
    private boolean sentByScheduler;

    @Column(name = "SentManually")
    private boolean sentManually;

    @Column(name = "Message")
    private String message;

    @Column(name = "TimeSent")
    private LocalDateTime timeSent;

    @Column(name = "UserRole")
    private int userRole;

    // Getters and Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public int getPersonId() {
        return personId;
    }

    public void setPersonId(int personId) {
        this.personId = personId;
    }

    public boolean isWasDelivered() {
        return wasDelivered;
    }

    public void setWasDelivered(boolean wasDelivered) {
        this.wasDelivered = wasDelivered;
    }

    public boolean isWasSentViaWhatsApp() {
        return wasSentViaWhatsApp;
    }

    public void setWasSentViaWhatsApp(boolean wasSentViaWhatsApp) {
        this.wasSentViaWhatsApp = wasSentViaWhatsApp;
    }

    public boolean isWasSentViaEmail() {
        return wasSentViaEmail;
    }

    public void setWasSentViaEmail(boolean wasSentViaEmail) {
        this.wasSentViaEmail = wasSentViaEmail;
    }

    public boolean isSentByScheduler() {
        return sentByScheduler;
    }

    public void setSentByScheduler(boolean sentByScheduler) {
        this.sentByScheduler = sentByScheduler;
    }

    public boolean isSentManually() {
        return sentManually;
    }

    public void setSentManually(boolean sentManually) {
        this.sentManually = sentManually;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public LocalDateTime getTimeSent() {
        return timeSent;
    }

    public void setTimeSent(LocalDateTime timeSent) {
        this.timeSent = timeSent;
    }

    public int getUserRole() {
        return userRole;
    }

    public void setUserRole(int userRole) {
        this.userRole = userRole;
    }
}
