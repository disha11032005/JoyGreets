package com.joygreets.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tbllogs")
public class Log {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Id")
    private int id;

    @Column(name = "PersonId")
    private int personId;

    @Column(name = "PersonName", length = 100)
    private String personName;

    @Column(name = "PersonEmail", length = 150)
    private String personEmail;

    @Column(name = "PersonPhone", length = 15)
    private String personPhone;

    @Column(name = "EventDate")
    private LocalDateTime eventDate;

    @Column(name = "SentDate")
    private LocalDateTime sentDate;

    @Column(name = "IsEmailSent")
    private boolean isEmailSent;

    @Column(name = "IsWhatsAppSent")
    private boolean isWhatsAppSent;

    @Column(name = "IsAdminNotified")
    private boolean isAdminNotified;

    @Column(name = "StatusMessage", length = 300)
    private String statusMessage;

    @Column(name = "EventType")
    private int eventType;

    @Column(name = "CreatedAt")
    private LocalDateTime createdAt;

    // Getters and Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getPersonId() {
        return personId;
    }

    public void setPersonId(int personId) {
        this.personId = personId;
    }

    public String getPersonName() {
        return personName;
    }

    public void setPersonName(String personName) {
        this.personName = personName;
    }

    public String getPersonEmail() {
        return personEmail;
    }

    public void setPersonEmail(String personEmail) {
        this.personEmail = personEmail;
    }

    public String getPersonPhone() {
        return personPhone;
    }

    public void setPersonPhone(String personPhone) {
        this.personPhone = personPhone;
    }

    public LocalDateTime getEventDate() {
        return eventDate;
    }

    public void setEventDate(LocalDateTime eventDate) {
        this.eventDate = eventDate;
    }

    public LocalDateTime getSentDate() {
        return sentDate;
    }

    public void setSentDate(LocalDateTime sentDate) {
        this.sentDate = sentDate;
    }

    public boolean isEmailSent() {
        return isEmailSent;
    }

    public void setEmailSent(boolean emailSent) {
        isEmailSent = emailSent;
    }

    public boolean isWhatsAppSent() {
        return isWhatsAppSent;
    }

    public void setWhatsAppSent(boolean whatsAppSent) {
        isWhatsAppSent = whatsAppSent;
    }

    public boolean isAdminNotified() {
        return isAdminNotified;
    }

    public void setAdminNotified(boolean adminNotified) {
        isAdminNotified = adminNotified;
    }

    public String getStatusMessage() {
        return statusMessage;
    }

    public void setStatusMessage(String statusMessage) {
        this.statusMessage = statusMessage;
    }

    public int getEventType() {
        return eventType;
    }

    public void setEventType(int eventType) {
        this.eventType = eventType;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
