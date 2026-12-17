# Base-tenant

# Fields – user guide

**Application:** Halleyx BSS SaaS platform  
**Module:** Fields  
**Last Updated:** 14.12.2026  
**Document Version:** 1.0  
**Document Status:** Draft

---

## Document control

| Field | Details |
|---|---|
| Document Name | Fields – User Guide and Manual |
| Application Name | Halleyx BSS SaaS platform |
| Module Name | Fields |
| Document Version | 1.0 |
| Created Date | 14.12.2026 |
| Last Updated | 14.12.2026 |
| Document Status | Draft |

---

## Table of contents

1. Introduction
   - 1.1 Purpose
   - 1.2 Intended audience
   - 1.3 Scope
2. Fields framework overview
   - 2.1 Introduction to the Fields framework
   - 2.2 Purpose of the framework
   - 2.3 Understanding module-specific fields requirements

---
# 1. Introduction

The Fields module in the Halleyx BSS SaaS platform provides a centralized way to manage and configure fields based on the business requirements of different organizations and application modules.

Different application modules handle different business operations and therefore require different types of information. For example, the Order module may contain predefined fields for customer and delivery details, while the Payment module may contain predefined fields for payment methods, transaction references, amounts, and payment dates. Organizations may also have additional requirements for collecting and managing information beyond the standard fields available in these modules.

The Fields module helps address these requirements by allowing authorized users to manage the available predefined fields and configure additional fields for supported application modules. Users can organize fields, configure their properties, define mandatory settings, control field visibility, establish validation rules, and specify selectable options where applicable.

The module also provides options to manage how configured fields are displayed in application forms and landing tables. These configurations can be published and made available in their respective supported modules, where the fields are displayed dynamically through a common Field framework.

This approach provides flexibility in managing field requirements, reduces the need for individual development of field configurations, and helps organizations accommodate changing business requirements across different application modules.

## 1.1 Purpose

The purpose of the Fields module is to provide a flexible and reusable framework for managing predefined and additional fields according to the requirements of different organizations and application modules within the Halleyx BSS SaaS platform.

The module helps users to:

- **Manage Predefined Fields:** Configure and manage the available predefined fields according to the requirements of supported application modules.
- **Configure Additional Fields:** Create and configure additional fields to capture information beyond the existing predefined fields.
- **Organize Field Structures:** Arrange fields using segments, tabs, and sections to maintain a structured presentation of information.
- **Configure Field Properties:** Define field names, types, mandatory settings, visibility rules, validation conditions, and selectable options.
- **Manage Table Presentation:** Select fields to be displayed in module landing tables, arrange their order, and configure filter options.
- **Display Fields Dynamically:** Display configured fields in the relevant module forms and landing tables using a common framework.

## 1.2 Intended audience

This document is intended for users who are responsible for configuring, managing, or using field configurations in the Base-tenant application.

It is particularly useful for:

- Administrators responsible for managing predefined and additional field configurations.
- Users who manage field structures and module-specific field requirements.
- Business users who need to understand and work with configured fields in different application modules.
- Users who need to understand the available Fields functionalities, configuration options, and workflows.

## 1.3 Scope

This document explains the functionalities, configuration options, and user workflows of the Fields module.

The scope covers:

- **Accessing the Module:** Navigating to the Fields module.
- **Understanding the Interface:** Exploring the available sections and interface elements.
- **Managing Field Structures:** Organizing predefined and additional fields within supported modules.
- **Configuring Properties:** Defining field names, types, mandatory settings, visibility, and selectable options.
- **Understanding Validation:** Learning how input values are validated based on configured rules.
- **Managing Table Presentation:** Selecting fields for module landing tables, arranging their display order, and configuring filter options.
- **Publishing Changes:** Saving configurations and publishing the changes to the respective application modules.

# 2. Fields framework overview

## 2.1 Introduction to the Fields framework

### What is a framework?

A framework is a structured foundation that provides reusable components, common rules, and predefined functionalities for building and managing application features.

It helps maintain consistency across different parts of an application and reduces the need to develop the same functionality repeatedly.

### What is the Fields framework?

The Fields framework in the Halleyx BSS SaaS platform provides a centralized interface to organize, configure, and manage field information across supported application modules.

Different application modules handle different business operations and require different types of information. The Fields framework allows authorized users to manage these requirements through a common configuration interface.

The framework provides a structured approach to organizing field configurations using segments, tabs, sections, and fields. Users can create the required structure, configure field properties, define field behaviour, and control how information is displayed within the respective application modules.

Instead of managing each field configuration separately within individual modules, users can use the Fields interface to manage these configurations through a common framework.

The framework supports the following major functionalities:

- **Segment Management:** Allows users to create segments to organize field configurations within a module. Users can define segment details such as its name, icon, position, and table type.
- **Tab Management:** Allows users to create tabs within the configuration to divide information into different categories and make navigation easier.
- **Section Management:** Allows users to create sections within tabs to group related fields and maintain an organized layout.
- **Field Management:** Allows users to add and configure fields within sections. Users can define field properties such as names, labels, types, mandatory settings, default values, and other available options.
- **Visibility and Validation:** Provides options to define conditions that control when fields are displayed and how user-entered information is validated.
- **<img width="1339" height="736" alt="Gemini_Generated_Image_20753dc2885e5014" src="https://github.com/user-attachments/assets/f8fc10c6-593c-4343-8b0d-2595f0d0185b" /> Logic:** Supports additional field behaviour through custom logic and data mapping options.
- **Table Configuration:** Allows users to select the fields displayed in the module landing tables, arrange their display order, and configure filter options.
- **Save and Publish:** Allows users to save configuration changes and publish them to the respective application modules.

The framework uses these configurations to determine how field information is organized, displayed, and handled within the supported application modules.

This provides a common approach to managing field configurations while allowing each module to maintain its own business-specific requirements.

## 2.2 Purpose of the framework

The primary purpose of the Fields framework is to provide a centralized and flexible way to manage field configurations across different application modules.

Different organizations may have different requirements for collecting, organizing, and displaying business information. Similarly, each application module may require its own field structure based on the business operations it supports.

The Fields framework helps accommodate these requirements by allowing authorized users to manage predefined fields and configure additional fields through the available configuration options.

The framework supports the following objectives:

- **Centralized Management:** Provides a common interface for managing field configurations across supported application modules.
- **Flexible Organization:** Allows users to organize information using segments, tabs, and sections.
- **Field Configuration:** Provides options to configure field properties, including field names, labels, types, mandatory settings, and selectable options.
- **Controlled Field Behaviour:** Allows users to define visibility conditions, validation rules, and additional behaviour through custom logic.
- **Module-specific Configuration:** Supports separate field configurations based on the requirements of individual application modules.
- **Table Customization:** Allows users to control which fields appear in landing tables and how they are arranged.
- **Dynamic Field Display:** Uses the configured information to display fields within the relevant module forms and landing tables.
- **Configuration Publishing:** Allows users to save configuration changes and publish them to the respective application modules.
- **Reduced Development Effort:** Reduces the need for individual development changes whenever supported field configurations need to be adjusted.

By providing these capabilities through a common framework, the application can accommodate different business requirements while maintaining a consistent approach to field management.

## 2.3 Understanding module-specific field requirements

### What is a module?

A module is a separate functional section of an application designed to manage a specific business operation.

Each module provides its own functionalities and forms for collecting, organizing, and managing information related to that operation.

For example, a SaaS application may contain the following modules:

- **Order Management:** Handles customer orders and maintains order-related information.
- **Opportunity Management:** Manages potential business deals and tracks their progress.
- **Accounts Management:** Maintains customer and organization information.
- **Lead Management:** Manages potential customers and their related information.

### Why do different modules require different fields?

Although these modules belong to the same application, each module handles a different business process and therefore requires different types of information.

For example, the Order module handles customer orders and requires information such as order status, order type, and due date. The Opportunity module manages potential business deals and requires information such as opportunity type, estimated value, and expected close date.

Each module contains predefined fields to support its standard business operations. However, organizations may also have specific requirements for managing additional information or modifying how available fields are configured and displayed.

The Fields framework provides a common interface to manage these configurations according to the requirements of each supported module.

### Example – different field requirements across modules

Consider a SaaS application containing the following four modules. Each module handles different business information and has its own field requirements.

#### 1. Order management module

The Order Management module handles customer orders and maintains information related to each order.

**Examples of fields:**

- Account Name
- Account ID
- First Name
- Last Name
- Order Status
- Order Due Date
- Category
- Order Type

#### 2. Opportunity management module

The Opportunity Management module manages potential business deals and tracks their progress.

**Examples of fields:**

- Opportunity Name
- Account Name
- Opportunity Type
- Contract Type
- Account ID
- Estimated Value
- Close Date
- Owner

#### 3. Accounts management module

The Accounts Management module maintains customer and organization information.

**Examples of fields:**

- Account Name
- Status
- Account Owner
- Number of Sites
- Title
- First Name
- Last Name
- Cell Number

#### 4. Lead management module

The Lead Management module manages information about potential customers and helps track their details.

**Examples of fields:**

- Customer Type
- Account Name
- Lead Type
- Lead Source
- Lead Owner
- Choose Contact
- Email
- Cell Number

### Understanding the example

The examples demonstrate that each application module has its own field requirements based on the business operations it supports.

Some fields are already available as predefined fields, while other fields may need to be added or configured according to the organization's requirements.

The Fields framework allows users to manage these requirements separately for each supported module. Users can organize the configurations into segments, tabs, and sections, add fields where required, configure their properties, and control how the information is displayed.

The configurations can then be saved and published to make the changes available in the respective application modules.

## 2.4 Overview of the available configuration options

The Fields interface provides different configuration options to help users organize and manage field information.![Uploading Gemini_Generated_Image_20753dc2885e5014.png…]()


These options work together to help users organize, configure, and manage the information required by different application modules.


## 2.5 Understanding the structure of the Fields framework

The Fields framework follows a structured arrangement to organize field configurations within each supported application module.

The configuration is organized using the following components:

**1. Segments**

Segments provide a way to group and organize field configurations within a module. Users can create segments and define details such as the segment name, icon, position, and table type.

**2. Tabs**

Tabs divide the configuration into separate categories. They help users navigate between different groups of information within a segment.

**3. Sections**

Sections are used to group related fields within a tab. They provide an organized area for displaying and managing fields.

**4. Fields**

Fields represent the individual information items within a section. Users can add fields and configure their properties based on the requirements of the application module.

The general structure can be understood as follows:

<escape>Segment → Tabs → Sections → Fields</escape>

Each component serves a specific purpose in organizing the configuration and helps maintain a clear structure when managing multiple fields.

## 2.6 Understanding the configuration workflow

The Fields framework follows a configuration workflow that allows users to organize and publish field configurations.

The general workflow is:

1. **Select the Module:** Open the required application module for which the field configuration needs to be managed.
2. **Create Segments:** Add segments to organize the required configurations.
3. **Create Tabs:** Divide the configuration into relevant categories.
4. **Create Sections:** Group related fields within the respective tabs.
5. **Add and Configure Fields:** Add the required fields and define their properties.
6. **Configure Field Behaviour:** Set visibility rules, validation conditions, and custom logic where required.
7. **Configure Tables:** Select and arrange the fields that should appear in the module landing table.
8. **Save Configuration:** Save the changes made to the configuration.
9. **Publish Configuration:** Publish the saved changes to make them available in the respective application module.

After publishing, the application uses the updated configuration to display and handle the corresponding information within the supported module.

The following sections explain each configuration option and its usage in detail.

## 2.7 Accessing the Field module

The Fields module can be accessed through the Settings area of the Halleyx BSS SaaS. Users can select the required business module and configure additional fields according to their requirements.

### Navigation steps

Follow the steps below to access the Fields configuration page:

1. **Log in to Halleyx BSS SaaS:** Open the application and log in using your registered credentials.<img width="1127" height="624" alt="Screenshot 2026-12-16 233055" src="https://github.com/user-attachments/assets/0d61e0e8-b788-4eef-8473-39bc6fbc7bc8" />

2. **Navigate to Settings:** From the application interface, open the Settings section.<img width="1124" height="622" alt="settings jpg" src="https://github.com/user-attachments/assets/53e1cc1b-f432-486b-922c-cd2d81bb79e6" />

3. **Select Fields:** Under Settings, select the **Fields** option to access the field configuration area.<img width="1124" height="618" alt="Screenshot 2026-12-16 231703" src="https://github.com/user-attachments/assets/a9bdb4c4-a962-4568-a338-1e8d1d3f95dd" />

4. **Select the Required Module:** Choose the business module for which you want to configure Fields, such as Order Management, Opportunity, Accounts Management, or Lead Management.<img width="1124" height="625" alt="Screenshot 2026-12-16 232550" src="https://github.com/user-attachments/assets/72e05761-c5e1-4ef5-b220-12d4b5ff6b05" />

5. **Open the Configuration Page:**<img width="1127" height="625" alt="Screenshot 2026-12-16 232906" src="https://github.com/user-attachments/assets/bdc39eec-932a-4f2c-a79a-cbe250d2cfff" />

 After selecting a module, the application displays its Fields configuration page.The main areas of the configuration page are explained below.

### 2.8.1 Module name and page title

The module name and page title identify the application module whose field configuration is currently open.

This helps users understand which module they are configuring and ensures that changes are made in the correct module.

### 2.8.2 Add Segment

The Add Segment option allows users to create a segment within the selected module.

While creating a segment, users can provide details such as:

- **Segment name:** Defines the name of the segment.
- **Icon name:** Specifies the icon associated with the segment.
- **Position:** Determines the position of the segment.
- **Table type:** Specifies whether the segment uses a Single or Multiple table type.
- **Schema name:** Identifies the schema associated with the segment.

These details help organize the field configuration according to the module's requirements.

### 2.8.3 Show Fields On

The Show Fields On option determines the views in which the configured fields should be available.

For example:
- **Create View:** Makes the configured fields available when creating a new record.
- **Edit View:** Makes the configured fields available when editing an existing record.

The available views help control where users can access the configured fields.

### 2.8.4 Tabs

Tabs help divide the configuration into separate categories within a segment.

Users can select a tab to access the sections and fields organized under it. This makes it easier to manage configurations when a module contains different groups of information.

### 2.8.5 Publish

The Publish option makes the saved configuration changes available in the respective application module.

Users should save their configuration changes before publishing them. Once published, the updated configuration can be used by the corresponding module.

### 2.8.6 Table Configuration

The Table Configuration option allows users to manage the fields displayed in the module's landing table.

Users can select the required table and configure its displayed columns using the available options.

The configuration includes:

- **Choose Table:** Selects the table for which the configuration needs to be managed.
- **Table Data View:** Displays the available table configuration.
- **Available Fields:** Lists the fields that can be added to the table.
- **Show in Filter:** Controls whether a field is available as a filter.
- **Table Fields:** Displays the fields selected for the table.
- **Field arrangement:** Allows users to organize the order in which the selected fields appear.

After making the required changes, users can save the table configuration or cancel the changes.

### 2.8.7 Add Section

The Add Section option allows users to create sections within a selected tab.

Sections help group related fields and organize the information displayed in the module's form.

Users can configure the section using the available options, such as its layout, column names, data layout, and expandable behaviour.

### 2.8.8 Add Field

The Add Field option allows users to add an additional field to a section.

After adding a field, users can configure its available properties and behaviour through the configuration options.

These options include:

- **Configuration:** Defines the basic properties of the field.
- **Visibility Rule:** Specifies the conditions under which the field should be displayed.
- **Field Validation:** Defines the validation conditions for the field.
- **Custom Logic:** Provides options to configure additional behaviour and logic for the field.

The available settings may vary depending on the selected field type and configuration.

The following sections explain these options and how to use them while managing field configurations.
