package com.carrental.dto;

public class CarDTO {
    private Long id;
    private String name;
    private String model;
    private String type;
    private Double pricePerDay;
    private String licensePlate;
    private Integer year;
    private Boolean available;

    public CarDTO() {}

    public CarDTO(Long id, String name, String model, String type, Double pricePerDay,
                  String licensePlate, Integer year, Boolean available) {
        this.id = id;
        this.name = name;
        this.model = model;
        this.type = type;
        this.pricePerDay = pricePerDay;
        this.licensePlate = licensePlate;
        this.year = year;
        this.available = available;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public Double getPricePerDay() { return pricePerDay; }
    public void setPricePerDay(Double pricePerDay) { this.pricePerDay = pricePerDay; }

    public String getLicensePlate() { return licensePlate; }
    public void setLicensePlate(String licensePlate) { this.licensePlate = licensePlate; }

    public Integer getYear() { return year; }
    public void setYear(Integer year) { this.year = year; }

    public Boolean getAvailable() { return available; }
    public void setAvailable(Boolean available) { this.available = available; }
}
