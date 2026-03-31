package com.joygreets.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tblotps")
public class Otp {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "OtpId")
    private int otpId;

    @Column(name = "OTP", length = 15)
    private String otp;

    @Column(name = "CreatedDateTime")
    private LocalDateTime createdDateTime;

    @Column(name = "UsedDateTime")
    private LocalDateTime usedDateTime;

    @Column(name = "SendTo", length = 100)
    private String sendTo;

    @Column(name = "WhereOTPUsed", length = 100)
    private String whereOTPUsed;

    // Getters and Setters
    public int getOtpId() {
        return otpId;
    }

    public void setOtpId(int otpId) {
        this.otpId = otpId;
    }

    public String getOtp() {
        return otp;
    }

    public void setOtp(String otp) {
        this.otp = otp;
    }

    public LocalDateTime getCreatedDateTime() {
        return createdDateTime;
    }

    public void setCreatedDateTime(LocalDateTime createdDateTime) {
        this.createdDateTime = createdDateTime;
    }

    public LocalDateTime getUsedDateTime() {
        return usedDateTime;
    }

    public void setUsedDateTime(LocalDateTime usedDateTime) {
        this.usedDateTime = usedDateTime;
    }

    public String getSendTo() {
        return sendTo;
    }

    public void setSendTo(String sendTo) {
        this.sendTo = sendTo;
    }

    public String getWhereOTPUsed() {
        return whereOTPUsed;
    }

    public void setWhereOTPUsed(String whereOTPUsed) {
        this.whereOTPUsed = whereOTPUsed;
    }
}
