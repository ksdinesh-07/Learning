# Base-tenant

# Custom Fields – User Guide

**Application:** Base-tenant  
**Module:** Custom Fields  
**Last Updated:** 14.12.2026  
**Document Version:** 1.0  
**Document Status:** Draft

---

## Document Control

| Field | Details |
|---|---|
| Document Name | Custom Fields – User Guide and Manual |
| Application Name | Base-tenant |
| Module Name | Custom Fields |
| Document Version | 1.0 |
| Created Date | 14.12.2026 |
| Last Updated | 14.12.2026 |
| Document Status | Draft |

---

## Table of Contents

1. Introduction
   - 1.1 Purpose
   - 1.2 Intended Audience
   - 1.3 Scope
2. Custom Field Framework Overview
   - 2.1 Introduction to the Custom Field Framework
   - 2.2 Purpose of the Framework
   - 2.3 Understanding Module-Specific Field Requirements

---

# 1. Introduction

The Custom Fields module in the Base-tenant SaaS application provides the flexibility to configure additional fields based on the business requirements of different organizations and application modules.

Different application modules handle different business operations and therefore require different types of information. For example, the Order module may require customer and delivery details, whereas the Payment module may require payment methods, transaction references, amounts, and payment dates. Similarly, different organizations may have their own requirements for collecting and managing information.

The standard fields available in an application module may not always cover these requirements. The Custom Fields module addresses this limitation by allowing authorized users to define and configure additional fields for supported modules without individually developing every field.

Users can configure field names, select appropriate field types, define mandatory settings, control field visibility, and specify selectable options where applicable.

The configured fields can then be displayed dynamically within their respective supported modules. This allows different modules to maintain independent field configurations while using a common Custom Field framework.

This approach improves application flexibility, reduces individual development effort, and helps accommodate changing business requirements.

## 1.1 Purpose

The purpose of the Custom Fields module is to provide a flexible and reusable way to configure additional fields according to the requirements of different organizations and application modules within the Base-tenant SaaS application.

The module helps users to:

- **Support Multiple Modules:** Configure separate sets of additional fields for Orders and other supported application modules.
- **Collect Business-Specific Information:** Add fields to capture information that is not available in standard application forms.
- **Configure Field Properties:** Define field names, types, mandatory settings, visibility, and selectable options.
- **Display Fields Dynamically:** Display configured fields in the relevant module forms without individually developing each field.
- **Promote Reusability:** Use a common Custom Field framework across supported modules while maintaining separate configurations for each module.

## 1.2 Intended Audience

This document is intended for users who are responsible for configuring, managing, or using custom fields in the Base-tenant application.

It is particularly useful for:

- Administrators responsible for configuring custom fields.
- Users who manage module-specific field requirements.
- Business users who need to understand and use configured fields.
- Users who need to understand the available Custom Field functionalities and workflows.

## 1.3 Scope

This document explains the functionalities, configuration options, and user workflows of the Custom Fields module.

The scope covers:

- **Accessing the Module:** Navigating to the Custom Field module.
- **Understanding the Interface:** Exploring the available sections and interface elements.
- **Creating Custom Fields:** Adding additional fields and selecting appropriate field types.
- **Configuring Field Properties:** Defining field names, mandatory settings, visibility, and dropdown options.
- **Understanding Field Validation:** Learning how custom field inputs are validated.
- **Using Custom Fields:** Viewing and using configured fields in supported application modules.
- **Managing Custom Fields:** Understanding how to manage existing field configurations.
- **Troubleshooting:** Identifying and resolving common issues related to custom fields.

---

# 2. Custom Field Framework Overview

## 2.1 Introduction to the Custom Field Framework

### What Is a Framework?

A framework in software development is a structured foundation that provides reusable components, predefined rules, and common functionality for building and managing application features.

It helps developers implement functionalities consistently without developing every component from scratch.

### What Is the Custom Field Framework?

The Custom Field framework in the Base-tenant application is a reusable, configuration-driven mechanism that allows authorized users to create, configure, and manage additional fields across supported application modules.

In a traditional application, the fields available in a form are generally defined within the application's code. When additional fields are required, developers may need to modify the existing form implementation.

The Custom Field framework provides an alternative approach by separating field configuration from individual module forms.

Instead of individually developing every additional field, authorized users can define fields through the Custom Field interface by configuring properties such as:

- **Field Name:** Identifies the custom field.
- **Field Label:** Defines the text displayed to users.
- **Field Type:** Determines the input component used to collect information.
- **Mandatory Setting:** Specifies whether the field requires user input.
- **Visibility Setting:** Controls whether the field is displayed.
- **Selectable Options:** Defines available choices for selection-based fields.
- **Other Field Properties:** Defines additional settings that control the field's appearance and behaviour.

The application uses these configurations to determine how the fields should be displayed and handled within the relevant supported module forms.

This approach reduces the need to individually hardcode additional fields into each module and allows field configurations to be managed through a common interface.

## 2.2 Purpose of the Framework

The primary purpose of the Custom Field framework is to accommodate changing business requirements by allowing additional fields to be configured without requiring separate development changes for every field.

In a SaaS application, different modules handle different business operations and therefore require different types of information.

For example:

- **Order Management:** May require additional information such as delivery instructions, order category, and customer reference.
- **Payment Management:** May require additional information such as payment method, transaction reference, and billing details.

If these requirements change, the application may need additional fields or modifications to existing field properties.

The Custom Field framework addresses these requirements through the following capabilities:

- **Reduced Development Effort:** Allows additional fields to be configured without individually developing each field.
- **Module Flexibility:** Supports different field requirements across application modules.
- **Reusability:** Uses a common framework to manage custom fields across supported modules.
- **Configuration Flexibility:** Allows authorized users to modify field properties through the interface.
- **Consistent Field Rendering:** Uses a common mechanism to display configured fields across supported module forms.
- **Adaptability:** Helps accommodate changing business requirements through field configuration.

## 2.3 Understanding Module-Specific Field Requirements

### What Is a Module?

A module is a separate functional section of an application designed to manage a specific business operation.

Each module provides its own functionalities and forms for collecting, organizing, and managing information related to that operation.

For example, a SaaS application may contain the following modules:

- **Order Management:** Handles customer orders and related order information.
- **Opportunity Management:** Manages potential business deals and tracks their progress.
- **Accounts Management:** Maintains customer or organization information.
- **Lead Management:** Manages potential customers and their related information.

### Why Do Different Modules Require Different Fields?

Although these modules belong to the same application, they do not collect the same information.

For example, the Order module requires information related to customer orders, whereas the Opportunity module requires information related to potential business deals.

Each module already contains its standard fields. However, organizations may require additional information that is not available in the existing forms.

These additional requirements can be accommodated through the Custom Field framework.

### Example – Different Field Requirements Across Modules

Consider a SaaS application containing the following four modules. Each module requires additional fields based on its business operations.

#### 1. Order Management Module

The Order Management module handles customer orders and maintains information related to each order.

**Example additional fields:**

- Account Name
- Account ID
- First Name
- Last Name
- Order Status
- Order Due Date
- Category
- Order Type

#### 2. Opportunity Management Module

The Opportunity Management module manages potential business deals and tracks their progress.

**Example additional fields:**

- Opportunity Name
- Account Name
- Opportunity Type
- Contract Type
- Account ID
- Estimated Value
- Close Date
- Owner

#### 3. Accounts Management Module

The Accounts Management module maintains customer and organization information.

**Example additional fields:**

- Account Name
- Status
- Account Owner
- Number of Sites
- Title
- First Name
- Last Name
- Cell Number

#### 4. Lead Management Module

The Lead Management module manages information about potential customers and helps track their details.

**Example additional fields:**

- Customer Type
- Account Name
- Lead Type
- Lead Source
- Lead Owner
- Choose Contact
- Email
- Cell Number

### Understanding the Example

The examples demonstrate that each module requires its own set of additional fields according to its business purpose.

For instance, the Order module requires order-related information, while the Opportunity module requires information about potential business deals.

Therefore, the Custom Field framework allows authorized users to configure additional fields separately for each supported module rather than maintaining the same field configuration across all modules.

The configured fields can then be organized and displayed within their respective module forms using the framework's reusable rendering mechanism.

The following sections explain how to access the Custom Field interface and how the configured fields are organized and managed.

## 2.4 Accessing the Custom Field Module

The Custom Fields module can be accessed through the Settings area of the Base-tenant application. Users can select the required business module and configure additional fields according to their requirements.

### Navigation Steps

Follow the steps below to access the Custom Fields configuration page:

1. **Log in to Base-tenant:** Open the application and log in using your registered credentials.<img width="1127" height="624" alt="Screenshot 2026-12-16 233055" src="https://github.com/user-attachments/assets/0d61e0e8-b788-4eef-8473-39bc6fbc7bc8" />

2. **Navigate to Settings:** From the application interface, open the Settings section.<img width="1124" height="622" alt="settings jpg" src="https://github.com/user-attachments/assets/53e1cc1b-f432-486b-922c-cd2d81bb79e6" />

3. **Select Fields:** Under Settings, select the **Fields** option to access the field configuration area.<img width="1124" height="618" alt="Screenshot 2026-12-16 231703" src="https://github.com/user-attachments/assets/a9bdb4c4-a962-4568-a338-1e8d1d3f95dd" />

4. **Select the Required Module:** Choose the business module for which you want to configure custom fields, such as Order Management, Opportunity, Accounts Management, or Lead Management.<img width="1124" height="625" alt="Screenshot 2026-12-16 232550" src="https://github.com/user-attachments/assets/72e05761-c5e1-4ef5-b220-12d4b5ff6b05" />

5. **Open the Configuration Page:**<img width="1127" height="625" alt="Screenshot 2026-12-16 232906" src="https://github.com/user-attachments/assets/bdc39eec-932a-4f2c-a79a-cbe250d2cfff" />

 After selecting a module, the application displays its Custom Fields configuration page.

## 2.5 Understanding the Custom Field Configuration Page

After selecting a business module, the application displays its Custom Fields configuration page. This page provides the interface for organizing and managing additional fields within the selected module.

The page contains different configuration elements that help users arrange fields, group related information, and control how fields are presented in the module.

The following elements are available on the configuration page.
<img width="1327" height="736" alt="Gemini_Generated_Image_81a7d3f82cb50943" src="https://github.com/user-attachments/assets/60630a46-afc7-493d-a015-bf795aa4048b" />


### 2.5.1 Module Name and Page Title

The top section displays the name of the selected business module along with the **Custom Fields** page title.

**Purpose:**
- Identifies the module currently being configured.
- Helps users understand which module's custom fields they are managing.

### 2.5.2 Add Segment

The **Add Segment** option allows users to create separate segments within the Custom Fields configuration.

**Purpose:**
- Provides a way to organize field configurations into separate segments.
- Helps structure the configuration when different segments are required.

### 2.5.3 Show Fields On

The **Show Fields On** option determines the module views in which the configured fields should be displayed.

For example, the page may provide options such as **Create and Edit View**.

**Purpose:**
- Controls the views in which custom fields are presented.
- Helps users configure where additional fields should be available.

### 2.5.4 Tabs

Tabs divide the module's form into different categories of information.

For example, the Opportunity module contains tabs such as:

- General Information
- Site Details
- Product Details
- Summary

**Purpose:**
- Organizes information into separate categories.
- Makes the form easier to navigate.
- Allows users to access related information through different tabs.

### 2.5.5 Publish

The **Publish** option is used to apply the configured changes to the selected module.

**Purpose:**
- Makes the configured changes available according to the application's publishing workflow.
- Allows users to publish their field configuration after completing the required changes.

### 2.5.6 Table Configuration

The **Table Configuration** option provides access to settings related to how information is displayed in the module's table or landing page.

**Purpose:**
- Allows users to manage the presentation of configured information in the table view.
- Helps control how relevant field information is displayed in the module's records list.

### 2.5.7 Add Section

The **Add Section** option allows users to create sections within the currently selected tab.

Each section can contain a group of related fields.

For example, in the Opportunity module, sections such as **Customer Type** and **General Info** are used to organize related information.

**Purpose:**
- Groups related fields together.
- Improves the organization of the module form.
- Makes information easier for users to identify and enter.

### 2.5.8 Add Field

The **Add Field** option allows users to create additional fields within a section.

For example, the Opportunity module may contain fields such as Opportunity Name, Account Name, First Name, Estimated Value, and Close Date.

**Purpose:**
- Allows users to add additional information fields to the module.
- Supports different field types based on the information being collected.
- Helps customize the module form according to business requirements.

## 2.6 Understanding the Field Organization Structure

The Custom Fields configuration page organizes additional fields using a hierarchical structure consisting of **Tabs, Sections, and Fields**.

This structure helps users arrange information logically within a business module. Instead of displaying all fields in a single form, related information can be grouped into categories and sections.

### 2.6.1 Understanding Tabs

A **Tab** represents a category of information within a module. It divides the module form into different areas so that users can access related information separately.

For example, the Opportunity module contains the following tabs:

- General Information
- Site Details
- Product Details
- Summary

Each tab represents a different category of information associated with an opportunity record.

**Purpose of Tabs:**
- Divide the module form into meaningful categories.
- Separate different types of information.
- Make navigation within the form easier.

### 2.6.2 Understanding Sections

A **Section** is a group of related fields within a tab. It helps organize fields based on their purpose or the type of information they collect.

For example, under the General Information tab of the Opportunity module, sections such as **Customer Type** and **General Info** can be used to group related fields.

**Purpose of Sections:**
- Group related fields together.
- Organize information within a tab.
- Improve the readability and structure of the form.

### 2.6.3 Understanding Fields

A **Field** is an individual input element used to collect, display, or select specific information in a module.

For example, the Opportunity module may contain fields such as:

- Opportunity Name
- Account Name
- First Name
- Estimated Value
- Close Date
- Email ID

Each field is designed to capture a particular piece of information.

**Purpose of Fields:**
- Collect additional information required by the business.
- Allow users to enter or select values.
- Extend the information maintained in a module.

### 2.6.4 Relationship Between Tabs, Sections, and Fields

Tabs, Sections, and Fields work together to organize the information displayed in a module.

The relationship follows this hierarchy:

**Module → Tabs → Sections → Fields**

For example:

| Level | Opportunity Module Example |
|---|---|
| Module | Opportunity |
| Tab | General Information |
| Section | General Info |
| Fields | Opportunity Name, Account Name, First Name |

In this structure:

1. The **Module** represents the business function.
2. The **Tab** divides the module form into categories.
3. The **Section** groups related fields within a tab.
4. The **Fields** collect or display individual pieces of information.

