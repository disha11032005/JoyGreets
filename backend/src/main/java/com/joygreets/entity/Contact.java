package com.joygreets.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tblcontacts")
public class Contact {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Id")
    private int id;

    @Column(name = "UserId")
    private int userId;

    @Column(name = "Name", length = 100)
    private String name;

    @Column(name = "EmailId", length = 150)
    private String emailId;

    @Column(name = "MobileNo2", length = 15)
    private String mobileNo2;

    @Column(name = "Profession", length = 100)
    private String profession;

    @Column(name = "Designation", length = 100)
    private String designation;

    @Column(name = "PersonTag")
    private String personTag;

    @Column(name = "JoiningDate")
    private LocalDateTime joiningDate;

    @Column(name = "Gender", length = 10)
    private String gender;

    @Column(name = "Address")
    private String address;

    @Column(name = "BirthDate")
    private LocalDateTime birthDate;

    @Column(name = "AnniversaryDate")
    private LocalDateTime anniversaryDate;

    @Column(name = "ImagePath")
    private String imagePath;

    @Column(name = "IsdDelivered")
    private boolean isdDelivered;

    @Column(name = "CreatedAt")
    private LocalDateTime createdAt;

    @Column(name = "UpdatedAt")
    private LocalDateTime updatedAt;

    @Column(name = "UserRole")
    private int userRole;

    @Column(name = "CategoryID")
    private String categoryID;

    @Column(name = "CompanyName", length = 50)
    private String companyName;

    @Column(name = "MobileNo", length = 15)
    private String mobileNo;

    @Column(name = "IsActive")
    private boolean isActive;

    @Column(name = "IsDeleted")
    private boolean isDeleted;

    @Column(name = "SourceType")
    private int sourceType;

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

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmailId() {
        return emailId;
    }

    public void setEmailId(String emailId) {
        this.emailId = emailId;
    }

    public String getMobileNo2() {
        return mobileNo2;
    }

    public void setMobileNo2(String mobileNo2) {
        this.mobileNo2 = mobileNo2;
    }

    public String getProfession() {
        return profession;
    }

    public void setProfession(String profession) {
        this.profession = profession;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public String getPersonTag() {
        return personTag;
    }

    public void setPersonTag(String personTag) {
        this.personTag = personTag;
    }

    public LocalDateTime getJoiningDate() {
        return joiningDate;
    }

    public void setJoiningDate(LocalDateTime joiningDate) {
        this.joiningDate = joiningDate;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public LocalDateTime getBirthDate() {
        return birthDate;
    }

    public void setBirthDate(LocalDateTime birthDate) {
        this.birthDate = birthDate;
    }

    public LocalDateTime getAnniversaryDate() {
        return anniversaryDate;
    }

    public void setAnniversaryDate(LocalDateTime anniversaryDate) {
        this.anniversaryDate = anniversaryDate;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }

    public boolean isIsdDelivered() {
        return isdDelivered;
    }

    public void setIsdDelivered(boolean isdDelivered) {
        this.isdDelivered = isdDelivered;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public int getUserRole() {
        return userRole;
    }

    public void setUserRole(int userRole) {
        this.userRole = userRole;
    }

    public String getCategoryID() {
        return categoryID;
    }

    public void setCategoryID(String categoryID) {
        this.categoryID = categoryID;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getMobileNo() {
        return mobileNo;
    }

    public void setMobileNo(String mobileNo) {
        this.mobileNo = mobileNo;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }

    public boolean isDeleted() {
        return isDeleted;
    }

    public void setDeleted(boolean deleted) {
        isDeleted = deleted;
    }

    public int getSourceType() {
        return sourceType;
    }

    public void setSourceType(int sourceType) {
        this.sourceType = sourceType;
    }
}
