package com.joygreets.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tblusers")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Id")
    private int id;

    @Column(name = "UserName")
    private String userName;

    @Column(name = "UserEmail")
    private String userEmail;

    @Column(name = "UserPhone")
    private String userPhone;

    @Column(name = "Password")
    private String password;

    @Column(name = "MPIN")
    private int mpin;

    @Column(name = "Address")
    private String address;

    @Column(name = "UserRole")
    private int userRole;

    @Column(name = "CreatedAt")
    private LocalDateTime createdAt;

    @Column(name = "ModifiedAt")
    private LocalDateTime modifiedAt;

    @Column(name = "Profession")
    private int profession;

    @Column(name = "UserPhoto")
    private String userPhoto;

    @Column(name = "Token")
    private String token;

    @Column(name = "UserRefernce")
    private int userReference;

    @Column(name = "IsActive")
    private boolean isActive;

    @Column(name = "CreatedBy")
    private int createdBy;

    @Column(name = "AppVersion")
    private String appVersion;

    @Column(name = "BusinessID")
    private Integer businessId; // nullable

    @Column(name = "IsSuperAdmin")
    private boolean isSuperAdmin;

    @Column(name = "GoogleAccessToken")
    private String googleAccessToken;

    @Column(name = "GoogleRefreshToken")
    private String googleRefreshToken;

    @Column(name = "GoogleTokenUpdatedAt")
    private LocalDateTime googleTokenUpdatedAt;

    // ================= GETTERS & SETTERS =================

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public String getUserPhone() {
        return userPhone;
    }

    public void setUserPhone(String userPhone) {
        this.userPhone = userPhone;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public int getMpin() {
        return mpin;
    }

    public void setMpin(int mpin) {
        this.mpin = mpin;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public int getUserRole() {
        return userRole;
    }

    public void setUserRole(int userRole) {
        this.userRole = userRole;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getModifiedAt() {
        return modifiedAt;
    }

    public void setModifiedAt(LocalDateTime modifiedAt) {
        this.modifiedAt = modifiedAt;
    }

    public int getProfession() {
        return profession;
    }

    public void setProfession(int profession) {
        this.profession = profession;
    }

    public String getUserPhoto() {
        return userPhoto;
    }

    public void setUserPhoto(String userPhoto) {
        this.userPhoto = userPhoto;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public int getUserReference() {
        return userReference;
    }

    public void setUserReference(int userReference) {
        this.userReference = userReference;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }

    public int getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(int createdBy) {
        this.createdBy = createdBy;
    }

    public String getAppVersion() {
        return appVersion;
    }

    public void setAppVersion(String appVersion) {
        this.appVersion = appVersion;
    }

    public Integer getBusinessId() {
        return businessId;
    }

    public void setBusinessId(Integer businessId) {
        this.businessId = businessId;
    }

    public boolean isSuperAdmin() {
        return isSuperAdmin;
    }

    public void setSuperAdmin(boolean superAdmin) {
        isSuperAdmin = superAdmin;
    }

    public String getGoogleAccessToken() {
        return googleAccessToken;
    }

    public void setGoogleAccessToken(String googleAccessToken) {
        this.googleAccessToken = googleAccessToken;
    }

    public String getGoogleRefreshToken() {
        return googleRefreshToken;
    }

    public void setGoogleRefreshToken(String googleRefreshToken) {
        this.googleRefreshToken = googleRefreshToken;
    }

    public LocalDateTime getGoogleTokenUpdatedAt() {
        return googleTokenUpdatedAt;
    }

    public void setGoogleTokenUpdatedAt(LocalDateTime googleTokenUpdatedAt) {
        this.googleTokenUpdatedAt = googleTokenUpdatedAt;
    }
}