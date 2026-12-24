# Halleyx BSS

# Fields – user guide

**Application:** Halleyx BSS 
**Module:** Fields  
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
| Document Status | Draft |

---

**TABLE OF CONTENTS**

- [1. Introduction](#1-introduction)
  - [1.1 Purpose](#11-purpose)
  - [1.2 Intended audience](#12-intended-audience)
  - [1.3 Scope](#13-scope)
- [2. Fields framework overview](#2-fields-framework-overview)
  - [2.1 Introduction to the Fields framework](#21-introduction-to-the-fields-framework)
    - [What is a framework?](#what-is-a-framework)
    - [What is the Fields framework?](#what-is-the-fields-framework)
  - [2.2 Purpose of the framework](#22-purpose-of-the-framework)
  - [2.3 Understanding module-specific field requirements](#23-understanding-module-specific-field-requirements)
    - [2.3.1What is a module?](#231what-is-a-module)
    - [2.3.2 Why do different modules require different fields?](#232-why-do-different-modules-require-different-fields)
    - [2.3.3 Example – different field requirements across modules](#233-example-different-field-requirements-across-modules)
      - [1. Order management module](#1-order-management-module)
      - [2. Opportunity management module](#2-opportunity-management-module)
      - [3. Accounts management module](#3-accounts-management-module)
      - [4. Lead management module](#4-lead-management-module)
    - [2.3.4 Understanding the example](#234-understanding-the-example)
  - [2.4 Accessing the Fields Module](#24-accessing-the-fields-module)
    - [2.4.1 Navigation Steps](#241-navigation-steps)
  - [2.5 Understanding the Fields Configuration Interface](#25-understanding-the-fields-configuration-interface)
    - [2.5.1 Module Name and Page Title](#251-module-name-and-page-title)
    - [2.5.2 Understanding the Configuration Structure](#252-understanding-the-configuration-structure)
    - [2.5.3 Understanding the Configuration Workflow](#253-understanding-the-configuration-workflow)
- [3. Configuring the Fields Module](#3-configuring-the-fields-module)
  - [3.1 Managing the Module Structure](#31-managing-the-module-structure)
    - [3.1.1 Adding a Segment](#311-adding-a-segment)
    - [3.1.2 Understanding Segment Properties](#312-understanding-segment-properties)
    - [3.1.3 Managing Tabs](#313-managing-tabs)
    - [3.1.4 Adding and Configuring Sections](#314-adding-and-configuring-sections)
    - [3.1.5 Choosing a One-Column or Two-Column Layout](#315-choosing-a-one-column-or-two-column-layout)
    - [3.1.6 Choosing the Data Layout Type](#316-choosing-the-data-layout-type)
    - [3.1.7 Configuring Section-Level Custom Logic](#317-configuring-section-level-custom-logic)
  - [3.2 Adding and Configuring Fields](#32-adding-and-configuring-fields)
    - [3.2.1 Understanding the Add Field Panel](#321-understanding-the-add-field-panel)
    - [3.2.2 Configuration Tab](#322-configuration-tab)
      - [A. Field Name](#a-field-name)
      - [B. Source](#b-source)
      - [C. Label Name](#c-label-name)
      - [D. Description](#d-description)
      - [E. Input Type](#e-input-type)
      - [F. Mandatory](#f-mandatory)
      - [G. Hide Field](#g-hide-field)
      - [H. Show Placeholder as Label](#h-show-placeholder-as-label)
      - [I. Read Only](#i-read-only)
      - [J. Tooltip Description](#j-tooltip-description)
    - [3.2.3 Available Input Types](#323-available-input-types)
      - [A. Text and Content Fields](#a-text-and-content-fields)
      - [B. Contact Information Fields](#b-contact-information-fields)
      - [C. Numeric and Financial Fields](#c-numeric-and-financial-fields)
      - [D. Date and Time Fields](#d-date-and-time-fields)
      - [E. Selection Fields](#e-selection-fields)
      - [F. Lookup and User Fields](#f-lookup-and-user-fields)
      - [G. File Upload Fields](#g-file-upload-fields)
      - [H. Structured Data Fields](#h-structured-data-fields)
      - [I. Display and Document Fields](#i-display-and-document-fields)
      - [J. Action Fields](#j-action-fields)
    - [3.2.4 Additional Settings for Selected Input Types](#324-additional-settings-for-selected-input-types)
    - [3.2.5 Visibility Rule Tab](#325-visibility-rule-tab)
      - [A. Understanding Visibility Rules](#a-understanding-visibility-rules)
      - [B. Configuring Visibility Conditions](#b-configuring-visibility-conditions)
      - [C. Example of a Visibility Rule](#c-example-of-a-visibility-rule)
    - [3.2.6 Field Validation Tab](#326-field-validation-tab)
      - [A. Understanding Field Validation](#a-understanding-field-validation)
      - [B. Configuring Validation Conditions](#b-configuring-validation-conditions)
      - [C. Validation Messages](#c-validation-messages)
      - [D. Example of Field Validation](#d-example-of-field-validation)
    - [3.2.7 Custom Logic Tab](#327-custom-logic-tab)
      - [A. Understanding Custom Logic](#a-understanding-custom-logic)
      - [B. Data Mapping](#b-data-mapping)
      - [C. Example of Lookup Field Data Mapping](#c-example-of-lookup-field-data-mapping)
    - [3.2.8 Saving Field Configuration](#328-saving-field-configuration)
  - [3.3 Configuring the landing table](#33-configuring-the-landing-table)
    - [3.3.1 Purpose of Table Configuration](#331-purpose-of-table-configuration)
    - [3.3.2 Understanding the Table Configuration panel](#332-understanding-the-table-configuration-panel)
      - [A. Choose Table](#a-choose-table)
      - [B. Table Data View](#b-table-data-view)
      - [C. Available Fields](#c-available-fields)
      - [D. Table Fields](#d-table-fields)
    - [3.3.3 Adding and organizing table fields](#333-adding-and-organizing-table-fields)
    - [3.3.5 Saving table configuration](#335-saving-table-configuration)
  - [3.4 Saving and publishing module configuration](#34-saving-and-publishing-module-configuration)
    - [3.4.1 Reviewing the configuration before publishing](#341-reviewing-the-configuration-before-publishing)
  - [3.5 Viewing and using configured fields](#35-viewing-and-using-configured-fields)
    - [3.5.1 Viewing fields in the Create view](#351-viewing-fields-in-the-create-view)
    - [3.5.2 Viewing fields in the Edit view](#352-viewing-fields-in-the-edit-view)
    - [3.5.3 Viewing fields in the landing table](#353-viewing-fields-in-the-landing-table)
    - [3.5.4 Example – Opportunity module](#354-example-opportunity-module)
- [4. Working of the Fields module framework](#4-working-of-the-fields-module-framework)
  - [4.1 How the Fields framework works](#41-how-the-fields-framework-works)
    - [4.1.1 Field definition](#411-field-definition)
    - [4.1.2 Schema creation and storage](#412-schema-creation-and-storage)
    - [4.1.3 Schema retrieval](#413-schema-retrieval)
    - [4.1.4 Schema and data preparation](#414-schema-and-data-preparation)
    - [4.1.5 Dynamic field rendering](#415-dynamic-field-rendering)
    - [4.1.6 User input and data updates](#416-user-input-and-data-updates)
    - [4.1.7 Validation and form submission](#417-validation-and-form-submission)
    - [4.1.8 Overall workflow](#418-overall-workflow)
  - [4.2 Configuration-driven architecture](#42-configuration-driven-architecture)
    - [4.2.1 Non-configuration-driven architecture](#421-non-configuration-driven-architecture)
    - [4.2.2 Configuration-driven architecture](#422-configuration-driven-architecture)
    - [4.2.3 Comparison between both architectures](#423-comparison-between-both-architectures)
    - [4.2.4 Schema payload](#424-schema-payload)
    - [4.2.5 Data payload](#425-data-payload)
    - [4.2.6 Relationship between schema and data](#426-relationship-between-schema-and-data)
  - [4.3 Dynamic field rendering](#43-dynamic-field-rendering)
    - [4.3.1 Parent component](#431-parent-component)
    - [4.3.2 Dynamic field component](#432-dynamic-field-component)
    - [4.3.3 Section-based field processing](#433-section-based-field-processing)
    - [4.3.4 Field rendering process](#434-field-rendering-process)
    - [4.3.5 Field processing pipeline](#435-field-processing-pipeline)
    - [4.3.6 Passing schema and data through props](#436-passing-schema-and-data-through-props)
  - [4.4 Communication between parent and child components](#44-communication-between-parent-and-child-components)
    - [4.4.1 Parent-to-child communication using props](#441-parent-to-child-communication-using-props)
    - [4.4.2 Child-to-parent communication using events](#442-child-to-parent-communication-using-events)
    - [4.4.3 Data synchronization](#443-data-synchronization)
    - [4.4.4 Parent and child communication flow](#444-parent-and-child-communication-flow)
  - [4.5 Field validation and visibility rules](#45-field-validation-and-visibility-rules)
    - [4.5.1 Field validation](#451-field-validation)
    - [4.5.2 Field validation configuration](#452-field-validation-configuration)
    - [4.5.3 Section-level validation](#453-section-level-validation)
    - [4.5.4 Field visibility](#454-field-visibility)
    - [4.5.5 Visibility conditions](#455-visibility-conditions)
    - [4.5.6 Difference between validation and visibility](#456-difference-between-validation-and-visibility)
  - [4.6 Custom logic and data mapping](#46-custom-logic-and-data-mapping)
    - [4.6.1 Field-level custom logic](#461-field-level-custom-logic)
    - [4.6.2 Section-level and schema-level logic](#462-section-level-and-schema-level-logic)
    - [4.6.3 Custom logic execution](#463-custom-logic-execution)
    - [4.6.4 Data mapping](#464-data-mapping)
    - [4.6.5 Updating field values](#465-updating-field-values)
    - [4.6.6 Data preparation and initialization](#466-data-preparation-and-initialization)
    - [4.6.7 Picklist and reference data preparation](#467-picklist-and-reference-data-preparation)
    - [4.6.8 Important methods and properties](#468-important-methods-and-properties)
  - [4.7 Supporting components and framework helpers](#47-supporting-components-and-framework-helpers)
    - [4.7.1 dynamicFieldDefinition.vue](#471-dynamicfielddefinitionvue)
    - [4.7.2 leftpannelComponent.vue](#472-leftpannelcomponentvue)
    - [4.7.3 discardComponent.vue](#473-discardcomponentvue)
    - [4.7.4 lookupComponent.vue](#474-lookupcomponentvue)
    - [4.7.5 addressComponent.vue](#475-addresscomponentvue)
    - [4.7.6 Global mixin and plugin helpers](#476-global-mixin-and-plugin-helpers)


# 1. Introduction

The Fields module in the Halleyx BSS platform provides a centralized way to manage and configure fields based on the business requirements of different organizations and application modules.

Different application modules handle different business operations and therefore require different types of information. For example, the Order module may contain predefined fields for customer and delivery details, while the Payment module may contain predefined fields for payment methods, transaction references, amounts, and payment dates. Organizations may also have additional requirements for collecting and managing information beyond the standard fields available in these modules.

The Fields module helps address these requirements by allowing authorized users to manage the available predefined fields and configure additional fields for supported application modules. Users can organize fields, configure their properties, define mandatory settings, control field visibility, establish validation rules.

The module also provides options to manage how configured fields are displayed in application forms and landing tables. These configurations can be published and made available in their respective supported modules, where the fields are displayed dynamically through a common Field framework.

This approach provides flexibility in managing field requirements, reduces the need for individual development of field configurations, and helps organizations accommodate changing business requirements across different application modules.

## 1.1 Purpose

The purpose of the Fields module is to provide a flexible and reusable framework for managing predefined and additional fields according to the requirements of different organizations and application modules within the Halleyx BSS platform.

The module helps users to:

- **Manage Predefined Fields:** Configure and manage the available predefined fields according to the requirements of supported application modules.
- **Configure Additional Fields:** Create and configure additional fields to capture information beyond the existing predefined fields.
- **Organize Field Structures:** Arrange fields using segments, tabs, and sections to maintain a structured presentation of information.
- **Configure Field Properties:** Define field names, types, mandatory settings, visibility rules, validation conditions, and selectable options.
- **Manage Table Presentation:** Select fields to be displayed in module landing tables, arrange their order, and configure filter options.
- **Display Fields Dynamically:** Display configured fields in the relevant module forms and landing tables using a common framework.

## 1.2 Intended audience

This document is intended for users who are responsible for configuring, managing, or using field configurations in the Halleyx BSS.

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
- **Save Changes:** Saving configurations and publishing the changes to the respective application modules.

# 2. Fields framework overview

## 2.1 Introduction to the Fields framework

### What is a framework?

A framework is a structured foundation that provides reusable components, common rules, and predefined functionalities for building and managing application features.

It helps maintain consistency across different parts of an application and reduces the need to develop the same functionality repeatedly.

### What is the Fields framework?

The Fields framework in the Halleyx BSS provides a centralized interface to organize, configure, and manage field information across supported application modules.

Different application modules handle different business operations and require different types of information. The Fields framework allows authorized users to manage these requirements through a common configuration interface.

The framework provides a structured approach to organizing field configurations using segments, tabs, sections, and fields. Users can create the required structure, configure field properties, define field behaviour, and control how information is displayed within the respective application modules.

Instead of managing each field configuration separately within individual modules, users can use the Fields interface to manage these configurations through a common framework.

The framework supports the following major functionalities:

- **Segment Management:** Allows users to add specific segments to a particular module. Users can configure segment details such as its name, icon, position, and table type.-
- **Tab Management:** Allows users to create tabs within the configuration to divide information into different categories and make navigation easier.
- **Section Management:** Allows users to create sections within tabs to group related fields and maintain an organized layout.
- **Field Management:** Allows users to add and configure fields within sections. Users can define field properties such as names, labels, types and other available options.
- **Visibility and Validation:** Provides options to define conditions that control when fields are displayed and how user-entered information is validated.
- **Custom Logic:** Allows users to write JavaScript logic using the Vennia JS editor to define additional behaviour and customize field operations based on specific requirements.-
- **Table Configuration:** Allows users to select the fields displayed in the module landing tables, arrange their display order, and configure filter options.
- **Save:** Allows users to save configuration changes to the respective application modules.

The framework uses these configurations to determine how field information is organized, displayed, and handled within the supported application modules.

This provides a common approach to managing field configurations while allowing each module to maintain its own business-specific requirements.

## 2.2 Purpose of the framework

The primary purpose of the Fields framework is to provide a centralized and flexible way to manage field configurations across different application modules.

Different organizations may have different requirements for collecting, organizing, and displaying business information. Similarly, each application module may require its own field structure based on the business operations it supports.

The Fields framework helps accommodate these requirements by allowing authorized users to manage predefined fields and configure additional fields through the available configuration options.

The framework supports the following objectives:

- **Centralized Management:** Provides a common interface for managing field configurations across supported application modules.
- **Flexible Organization:** Allows users to organize information using segments, tabs, and sections.
- **Field Configuration:** Provides options to configure field properties, including field names, labels, types and etc.
- **Controlled Field Behaviour:** Allows users to define visibility conditions, validation rules, and additional behaviour through custom logic.
- **Module-specific Configuration:** Supports separate field configurations based on the requirements of individual application modules.
- **Table Customization:** Allows users to control which fields appear in landing tables and how they are arranged.
- **Dynamic Field Display:** Uses the configured information to display fields within the relevant module forms and landing tables.
- **Save Configuration :** Allows users to save configuration changes and publish them to the respective application modules.
- **Reduced Development Effort:** Reduces the need for individual development changes whenever supported field configurations need to be adjusted.

By providing these capabilities through a common framework, the application can accommodate different business requirements while maintaining a consistent approach to field management.

## 2.3 Understanding module-specific field requirements

### 2.3.1What is a module?

A module is a separate functional section of an application designed to manage a specific business operation.

Each module provides its own functionalities and forms for collecting, organizing, and managing information related to that operation.

For example, a SaaS application may contain the following modules:

- **Order Management:** Handles customer orders and maintains order-related information.
- **Opportunity Management:** Manages potential business deals and tracks their progress.
- **Accounts Management:** Maintains customer and organization information.
- **Lead Management:** Manages potential customers and their related information.

### 2.3.2 Why do different modules require different fields?

Although these modules belong to the same application, each module handles a different business process and therefore requires different types of information.

For example, the Order module handles customer orders and requires information such as order status, order type, and due date. The Opportunity module manages potential business deals and requires information such as opportunity type, estimated value, and expected close date.

Each module contains predefined fields to support its standard business operations. However, organizations may also have specific requirements for managing additional information or modifying how available fields are configured and displayed.

The Fields framework provides a common interface to manage these configurations according to the requirements of each supported module.

### 2.3.3 Example – different field requirements across modules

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

### 2.3.4 Understanding the example

The examples demonstrate that each application module has its own field requirements based on the business operations it supports.

Some fields are already available as predefined fields, while other fields may need to be added or configured according to the organization's requirements.

The Fields framework allows users to manage these requirements separately for each supported module. Users can organize the configurations into segments, tabs, and sections, add fields where required, configure their properties, and control how the information is displayed.

The configurations can then be saved and published to make the changes available in the respective application modules.


## 2.4 Accessing the Fields Module

### 2.4.1 Navigation Steps

The Fields module can be accessed through the Settings area of Halleyx BSS. Users can select the required business module and configure additional fields according to their requirements.

Follow the steps below to access the Fields configuration page:

1. **Log in to Halleyx BSS SaaS:** Open the application and log in using your registered credentials.

   <img width="1127" height="624" alt="Screenshot 2026-12-16 233055" src="https://github.com/user-attachments/assets/0d61e0e8-b788-4eef-8473-39bc6fbc7bc8" />

2. **Navigate to Settings:** From the application interface, open the Settings section.

   <img width="1124" height="622" alt="settings jpg" src="https://github.com/user-attachments/assets/53e1cc1b-f432-486b-922c-cd2d81bb79e6" />

3. **Select Fields:** Under Settings, select the **Fields** option to access the field configuration area.

   <img width="1124" height="618" alt="Screenshot 2026-12-16 231703" src="https://github.com/user-attachments/assets/a9bdb4c4-a962-4568-a338-1e8d1d3f95dd" />

4. **Select the Required Module:** Choose the business module for which you want to configure fields, such as Order Management, Opportunity, Accounts Management, or Lead Management.

   <img width="1124" height="625" alt="Screenshot 2026-12-16 232550" src="https://github.com/user-attachments/assets/72e05761-c5e1-4ef5-b220-12d4b5ff6b05" />

5. **Open the Configuration Page:** After selecting the required module, the application displays its Fields configuration page.

   <img width="1127" height="625" alt="Screenshot 2026-12-16 232906" src="https://github.com/user-attachments/assets/bdc39eec-932a-4f2c-a79a-cbe250d2cfff" />

The configuration page provides options to organize segments, tabs, sections, and fields. It also allows users to configure field behaviour and customize the module's landing table.

## 2.5 Understanding the Fields Configuration Interface

The Fields configuration interface provides a structured workspace for managing and customizing fields within the selected application module.

It contains different configuration options that help users identify the selected module, understand the arrangement of segments, tabs, sections, and fields, and follow the configuration workflow.

### 2.5.1 Module Name and Page Title

The module name and page title identify the application module whose field configuration is currently open.

This helps users understand which module they are configuring and ensures that changes are made to the correct module.

<img width="1127" height="628" alt="Screenshot 2026-12-21 075456" src="https://github.com/user-attachments/assets/dcce3e53-89a8-484f-8a75-7ceff86509e0" />

### 2.5.2 Understanding the Configuration Structure

The Fields framework follows a structured arrangement to organize field configurations within each supported application module.

The configuration is organized using the following components:

<img width="1326" height="736" alt="Gemini_Generated_Image_3441e307b4675028" src="https://github.com/user-attachments/assets/0fef1dad-da3a-4aa9-a4f7-bbdcd1625688" />

**1. Segments**

Segments provide a way to group and organize field configurations within a module. Users can create segments and define details such as the segment name, icon, position, and table type.

**2. Tabs**

Tabs divide the configuration into separate categories. They help users navigate between different groups of information within a segment.

**3. Sections**

Sections are used to group related fields within a tab. They provide an organized area for displaying and managing fields.

**4. Fields**

Fields represent the individual information items within a section. Users can add fields and configure their properties based on the requirements of the application module.

The general structure can be understood as follows:

**Segment → Tabs → Sections → Fields**

Each component serves a specific purpose in organizing the configuration and helps maintain a clear structure when managing multiple fields.

### 2.5.3 Understanding the Configuration Workflow

The Fields framework follows a configuration workflow that allows users to organize, customize, and save field configurations.

The general workflow is:

1. **Select the Module:** Open the required application module for which the field configuration needs to be managed.
2. **Create Segments:** Add segments to organize the required configurations.
3. **Create Tabs:** Divide the configuration into relevant categories.
4. **Create Sections:** Group related fields within the respective tabs.
5. **Add and Configure Fields:** Add the required fields and define their properties.
6. **Configure Field Behaviour:** Set visibility rules, validation conditions, and custom logic where required.
7. **Configure Tables:** Select and arrange the fields that should appear in the module's landing table.
8. **Save Configuration:** Save the changes made to the configuration.

After the configuration is saved and published, where applicable, the application uses the updated settings to display and handle the corresponding information within the supported module.

The following sections explain each configuration option and its usage in detail.

# 3. Configuring the Fields Module

## 3.1 Managing the Module Structure

The Fields module allows users to organize the configuration of a selected application module using segments, tabs, and sections. These components provide a structured arrangement for grouping related information and managing fields.

The following sections explain how to create and configure each component.

### 3.1.1 Adding a Segment

The **Add Segment** option allows users to create a new segment within the selected module. Segments help organize different groups of information and provide a separate configuration area within the module.

To add a segment, select the **Add Segment** option and provide the required details in the configuration panel.

<img width="1127" height="626" alt="Screenshot 2026-12-21 163449" src="https://github.com/user-attachments/assets/7ba1776f-fbb4-4bfd-9197-c6136ee97a8f" />

After entering the required details, select **Add** to create the segment.

### 3.1.2 Understanding Segment Properties

While creating a segment, users can configure the following properties:

- **Segment Name:** Defines the name used to identify the segment within the module.
- **Icon Name:** Specifies the icon associated with the segment.
- **Position:** Determines the display order or position of the segment.
- **Table Type:** Specifies whether the segment uses a Single or Multiple table type.
- **Schema Name:** Identifies the schema associated with the segment.

These properties help define how the segment is identified, organized, and associated with the module's configuration.

### 3.1.3 Managing Tabs

Tabs help divide the configuration into separate categories within a segment. They allow users to organize related sections and fields under different headings.

Users can select a tab to access the sections and fields organized under it. This makes it easier to navigate and manage configurations when a module contains different groups of information.

For example, an Order Management module may contain the following tabs:

- Order Information
- Site Details
- Product Details
- Billing Details

Each tab can contain multiple sections based on the information that needs to be collected.

### 3.1.4 Adding and Configuring Sections

Sections are used to group related fields within a tab. When adding or editing a section, users can configure its layout, column names, and data arrangement through the **Configuration** tab.

The available settings depend on the selected section layout.

<img width="1127" height="630" alt="Screenshot 2026-12-21 164552" src="https://github.com/user-attachments/assets/11c7072b-585f-459b-b245-dc1100f48844" />

*Figure: One-column layout*

<img width="1127" height="624" alt="Screenshot 2026-12-21 162531" src="https://github.com/user-attachments/assets/2086fcc9-7b77-4bb1-a9fc-b55f5bf2f431" />

*Figure: Two-column layout*

The section configuration includes the following settings:

| Setting | Description |
|---|---|
| Select Section Layout | Allows users to choose One Column or Two Column to determine how fields are arranged. |
| Column Name | Allows users to enter a name for each column. Separate labels can be provided for the languages enabled for the tenant. |
| Data Layout | Determines whether the section stores a single set of information or multiple entries. |
| Show as Expandable Section | When enabled for a Repeatable Section, displays repeated entries in expandable areas. |
| Use Single Header for Both Columns | Available for a two-column layout. Allows both columns to share a single header. |

Complete the required section details and column names based on the selected layout and tenant language settings.

The section drawer also contains a **Custom Logic** tab, which is explained in Section 3.1.7.

### 3.1.5 Choosing a One-Column or Two-Column Layout

The section layout determines how fields are arranged within a section. Users can choose between One Column and Two Column layouts based on the form's requirements.

**One-Column Layout**

Choose **One Column** when fields should be displayed vertically in a single column.

This layout is useful when:

- The form contains longer fields or descriptions.
- Information needs to be displayed in a simple top-to-bottom arrangement.
- A single-column form structure is preferred.

**Two-Column Layout**

Choose **Two Column** when related fields can be displayed side by side.

This layout is useful when:

- Multiple related fields need to be displayed together.
- The form requires a more compact arrangement.
- Information can be logically divided into two columns.

For a two-column layout, users can configure separate column names. They can also enable **Use Single Header for Both Columns** when both columns should share one header.

Check the layout in Preview to ensure that the fields are displayed correctly, particularly on smaller screens.

### 3.1.6 Choosing the Data Layout Type

The **Data Layout** setting determines whether a section stores one set of information or multiple entries.

Users can choose between the following options:

**Single Section**

Choose **Single Section** when the user needs to enter only one set of information within the section.

*Example:* A Requester Details section that collects one name, one email address, and one phone number.

**Repeatable Section**

Choose **Repeatable Section** when the user needs to add multiple records of the same type within a section.

*Example:* An Order Items section where the user can add several items, each containing its own item name, quantity, and description.

When **Repeatable Section** is selected, users can also configure the **Show as Expandable Section** option:

- **Enabled:** Each repeated entry is displayed in an expandable area. This helps keep the form compact when multiple records are added.
- **Disabled:** Repeated entries are displayed without the expandable presentation.

Use Repeatable Section only when the information represents multiple records. The setting should be selected based on the type of data being collected rather than only its visual appearance.

### 3.1.7 Configuring Section-Level Custom Logic

The section drawer also provides a **Custom Logic** tab. It allows users to define additional logic for a section when the standard configuration options are not sufficient.

Section-level custom logic can be used when a section requires additional data preparation or processing based on the application's requirements.

<img width="1127" height="629" alt="Screenshot 2026-12-21 164741" src="https://github.com/user-attachments/assets/952668d4-c683-4b80-9138-917af40162ff" />

**Example: Section-Level Custom Logic**

Consider an Order Items section that stores multiple item entries. A custom logic requirement might involve calculating the total price of each item and the overall order subtotal.

The following JavaScript illustrates this example:

```javascript
// Get all order items
const orderItems = this.formData.orderItems || [];

// Prepare each order item
const preparedItems = orderItems.map((item) => {
    const quantity = Number(item.quantity) || 0;
    const unitPrice = Number(item.unitPrice) || 0;

    return {
        ...item,
        lineTotal: quantity * unitPrice
    };
});

// Calculate the order subtotal
const subtotal = preparedItems.reduce((total, item) => {
    return total + item.lineTotal;
}, 0);

// Update the form data
this.formData.orderItems = preparedItems;
this.formData.orderSubtotal = subtotal;
```
*Explanation:*

1. Reads the repeated order item entries.
2. Calculates the line total for each item using its quantity and unit price.
3. Creates updated item objects containing the calculated line totals.
4. Calculates the subtotal of all order items.
5. Updates the form data with the prepared items and calculated subtotal.


## 3.2 Adding and Configuring Fields

The Fields module allows users to add individual fields within a section and configure their properties according to the requirements of the selected application module.

Each field can be configured with an appropriate input type, display settings, visibility conditions, validation rules, and custom logic where supported.

### 3.2.1 Understanding the Add Field Panel

The **Add Field** panel provides different configuration options for defining the properties and behaviour of a field.

When adding a new field, the panel contains four tabs:

1. **Configuration:** Defines the field name, label, input type, and other basic properties.
2. **Visibility Rule:** Controls whether the field is displayed or hidden based on specified conditions.
3. **Field Validation:** Defines validation conditions to check the information entered by the user.
4. **Custom Logic:** Allows additional field-level behaviour and data mapping to be configured where supported.

The available settings may vary depending on the selected input type. Configure the field name and input type first, then complete the settings relevant to that field.

### 3.2.2 Configuration Tab

The Configuration tab contains the field's identity, display, and behaviour settings. Some settings are available only for particular input types.

<img width="1126" height="626" alt="Screenshot 2026-12-21 181956" src="https://github.com/user-attachments/assets/05d3ee90-108f-41b5-9c7d-055a904a70a7" />

The Configuration tab includes the following settings:

| Setting | Description |
|---|---|
| Field Name | Required identifier used to identify the field in the form data. Use a clear, unique name. |
| Source | Optional source reference used by the field when applicable. |
| Label Name | Text displayed to the person filling out the form. Separate labels can be provided for the languages enabled for the tenant. |
| Description | Additional information that explains the purpose of the field. |
| Input Type | Required selection that determines which field component is displayed. |
| Mandatory | Makes the field required when the selected input type supports this setting. |
| Hide Field | Hides the field from the form display. |
| Show Placeholder as Label | Uses the placeholder as the field's label presentation where supported. |
| Read Only | Displays the field value without allowing the user to edit it. |
| Tooltip Description | Adds guidance that users can view for the field. Tooltip content can be configured using the available tooltip modes. |

#### A. Field Name

Enter a meaningful name that identifies the information being collected.

Examples:

- `requesterName`
- `deliveryAddress`
- `itemQuantity`

Avoid using the same field name for different fields in the same data structure. A clear field name also makes it easier to understand the form configuration later.

#### B. Source

Use Source when the field needs a source reference as part of its configuration. The exact source behaviour depends on the selected input type and the options available in the panel.

#### C. Label Name

Enter the label that the person filling out the form should see. If multiple tenant languages are enabled, provide a label for each language that the form must support.

For example:

- English: Requester name
- French: Nom du demandeur
- Spanish: Nombre del solicitante

Use a label that clearly tells the user what information is expected.

#### D. Description

Enter additional information when the label alone is not enough to explain the field. Keep the description short and relevant.

#### E. Input Type

Select the input type that matches the information the user needs to provide. The available input types are grouped by purpose and explained in Section 3.2.3.

#### F. Mandatory

Enable Mandatory when the user must provide a value before the form can proceed.

This option is not displayed for every input type. For example, the field builder does not show it for Header, Button, Switch, Suite run, and the upload field types.

#### G. Hide Field

Enable this option when the field should not be displayed in the form.

Use a Visibility Rule instead when the field should appear or disappear depending on another field's value.

#### H. Show Placeholder as Label

Enable this option when the placeholder should also be used as the label presentation.

This setting is not available for every input type. Make sure the field remains understandable to the person completing the form.

#### I. Read Only

Enable Read Only when the user should be able to see the field value but should not change it.

For example, a value populated by the platform may need to be displayed without allowing manual changes.

#### J. Tooltip Description

Enable **Tooltip Description** when users need additional guidance about a field.

The tooltip configuration provides the following choices, depending on the selected mode:

- **Static Value:** Enter tooltip text. Separate tooltip text can be provided for each configured language. The text field has a 250-character limit.

- **Dynamic Values:** Choose how the tooltip content is obtained:
  - **Custom Logic:** Provide the logic used to determine the tooltip content.
  - **Field History:** Display previous values from the field history. The maximum number of values can be configured from 1 to 7.
  - **Field Data:** Select the fields whose data should be used in the tooltip.

Keep tooltip content short and focused. It should help the user understand what to enter without repeating the field label.

### 3.2.3 Available Input Types

The Input Type dropdown provides different field components for collecting, displaying, or working with information.

Choose an input type based on the kind of information required in the form.

#### A. Text and Content Fields

| Field Type | Purpose |
|---|---|
| Single Line Text | Collects short text, such as names, titles, or brief information. |
| Single Border Text | Collects short text using a single-border input field. |
| Multi Line Text | Collects longer text, such as comments, feedback, or descriptions. |
| Text Editor | Allows users to enter and format rich text. |
| Header | Displays headings or titles to organize form sections. |

#### B. Contact Information Fields

| Field Type | Purpose |
|---|---|
| Email | Collects email addresses. |
| Phone Number | Collects contact phone numbers. |
| URL | Collects website links or web addresses. |
| Address | Collects address information, such as street, city, state, and postal code. |

#### C. Numeric and Financial Fields

| Field Type | Purpose |
|---|---|
| Number | Collects numerical values, such as quantities or measurements. |
| Currency | Collects monetary values, such as prices, fees, or expenses. |
| Formula | Displays calculated values based on a formula and other field values. |

#### D. Date and Time Fields

| Field Type | Purpose |
|---|---|
| Date | Allows users to select a date using a date picker. |

#### E. Selection Fields

| Field Type | Purpose |
|---|---|
| Dropdown | Allows users to select one option from a predefined list. |
| Radio Select | Displays multiple options and allows users to select one. |
| Checkbox | Allows users to select options using checkboxes. |
| Multiselect | Allows users to select multiple options from a list. |
| Switch | Allows users to enable or disable an option. |
| Status | Displays or collects a status value, such as Pending, Active, or Completed. |

#### F. Lookup and User Fields

| Field Type | Purpose |
|---|---|
| Lookup | Allows users to search for and select an existing record from a data source. |
| Multi Lookup | Allows users to select multiple existing records from a data source. |
| User | Allows users to select an existing application user. |

#### G. File Upload Fields

| Field Type | Purpose |
|---|---|
| Upload - Profile Picture | Allows users to upload a profile image. |
| Upload - Regular | Allows users to upload a single file, such as a document or image. |
| Upload - Multiple | Allows users to upload multiple files in one field. |

#### H. Structured Data Fields

| Field Type | Purpose |
|---|---|
| Collection | Groups related information into a structured collection of data. |
| Table | Displays information in rows and columns for working with tabular data. |

#### I. Display and Document Fields

| Field Type | Purpose |
|---|---|
| Cards | Presents information in a card-based layout for easier viewing and selection. |
| Document Template | Provides a document-template-based component for working with structured document content. |

#### J. Action Fields

| Field Type | Purpose |
|---|---|
| Button | Provides a clickable button for triggering an available form action. |
| Suite Run | Provides a specialized component for Suite run-related functionality. |

### 3.2.4 Additional Settings for Selected Input Types

Some input types display additional settings after they are selected. These settings allow users to configure the field according to its specific requirements.

The following additional settings are available in the field configuration panel:

| Input Type | Additional Settings |
|---|---|
| Button | Button type, position, and colour code. |
| Upload - Regular | Supported document types and maximum file size. |
| Upload - Multiple | Supported document types and maximum file size. |
| Checkbox | Label position. |
| Radio Select | Label position. |
| User | User roles that can be selected. |
| Number | Minimum and maximum limits. |
| Lookup | A Multi Type option that changes the lookup to allow multiple selections. |
| Table | Table column labels, column input type, and data mapping for each column. |

For **Upload - Regular** and **Upload - Multiple**, the available file type and maximum-size choices are controlled by the platform.

The current configuration panel includes the following file types:

- JPG
- JPEG
- PNG
- XLSX
- PDF
- TXT

The available maximum file-size choices are:

- 1 MB
- 5 MB
- 10 MB
- 15 MB
- 20 MB

**Note:** The Multi Lookup option is configured through the Lookup input type by enabling **Multi Type**. It is not a separate lookup configuration panel.

Not every field type has the same settings. After selecting an input type, review the options displayed in the Configuration tab and complete the settings that apply to that field.

### 3.2.5 Visibility Rule Tab

The Visibility Rule tab controls whether a field is shown or hidden based on the value or state of another field.

This is useful when some questions are relevant only after the user makes a particular selection.

<img width="1126" height="618" alt="Screenshot 2026-12-21 182133" src="https://github.com/user-attachments/assets/e4b02e34-af58-43f7-bbf1-b9fb457db772" />

#### A. Understanding Visibility Rules

The Visibility Rule tab includes the following controls:

- **Visibility Rule Switch:** Enables or disables the visibility rule for the field.
- **Field Name and Input Type:** Identifies the field whose visibility is being configured.
- **When:** Determines how multiple conditions are evaluated:
  - **All:** Every configured condition must match.
  - **Any:** At least one configured condition must match.
- **Rule:** Select the field or value that the condition should check, then select the comparison condition available for it.
- **Add Condition:** Adds another condition to the rule.
- **Then:** Choose the action to perform when the condition or conditions match:
  - **Show Field:** Displays the field.
  - **Hide Field:** Hides the field.

#### B. Configuring Visibility Conditions

Follow the steps below to configure a visibility rule:

1. Open the field configuration panel for the field whose visibility you want to control.
2. Select **Visibility Rule**.
3. Enable the Visibility Rule switch.
4. Under **When**, choose **All** if every condition must be true, or **Any** if at least one condition is enough.
5. Configure the first rule by selecting the relevant field and comparison condition.
6. Select **Add Condition** if another condition is required.
7. Under **Then**, choose **Show Field** or **Hide Field**.
8. Save the field configuration.
9. Open Preview and test the rule with values that make the condition true and false.

#### C. Example of a Visibility Rule

**Example: Show equipment details only when needed**

Imagine the form contains these fields:

- **Equipment Required?:** A field where the user chooses Yes or No.
- **Equipment Details:** A field where the user enters the required equipment information.

Configure a visibility rule for **Equipment Details** so that it is shown when **Equipment Required?** matches Yes.

Choose **Hide Field** as the action when the condition does not match, if that is the intended behaviour.

Use **All** for combined requirements. For example, show a delivery instruction field only when the delivery option is selected and the delivery method is not empty.

Use **Any** when either of multiple conditions should cause the field to appear.

The available fields and comparison conditions depend on the selected input type and the values configured in the form. Always test both outcomes in Preview so that a field does not remain visible when it should be hidden.

### 3.2.6 Field Validation Tab

The Field Validation tab defines checks for an individual field. Validation helps ensure that the information entered by the user meets the form's requirements.

<img width="1124" height="625" alt="Screenshot 2026-12-21 182243" src="https://github.com/user-attachments/assets/9ed841bf-aab3-470e-9dbc-f3cb5bf2ffec" />

#### A. Understanding Field Validation

The Field Validation tab includes the following controls:

- **Field Validation Switch:** Enables or disables validation for the field.
- **Field Name and Input Type:** Identifies the field being validated.
- **Rule:** Select a validation condition that matches the selected input type.
- **Validation Message:** Enter the message that should be shown when the value does not satisfy the rule. The message can be configured for the languages available in the tenant.
- **Add Condition:** Adds another validation condition when required.

The available validation conditions depend on the field type.

For example, the Date field may provide conditions such as:

- Is Empty
- Is Selected Date
- Is Null
- Is Not Null
- Is Before
- Is After
- Is Greater Than or Equal to a Specific Date

Other input types may provide different conditions. Select a condition that matches the value the field is expected to collect.

#### B. Configuring Validation Conditions

Follow the steps below to configure field validation:

1. Open the field configuration panel.
2. Select **Field Validation**.
3. Enable the Field Validation switch.
4. Select the validation condition from the Rule dropdown.
5. Add another condition if required.
6. Enter a clear validation message for the relevant language or languages.
7. Save the field configuration.
8. Open Preview and test values that should pass and fail the validation.

#### C. Validation Messages

Validation messages inform users when the information entered does not meet the configured conditions.

A good validation message should explain what the user needs to correct.

Examples:

- Enter a valid quantity.
- Select a delivery date.
- Provide a valid email address.

Avoid messages such as "Invalid input" when a more useful explanation can be provided.

#### D. Example of Field Validation

**Example: Required delivery date**

Consider a form containing a **Delivery Date** field. The user must select a delivery date before proceeding.

A validation rule can be configured to check whether the date is empty.

If the condition is not satisfied, the following validation message can be displayed:

"Select a delivery date."

This helps users identify the missing information and correct it before proceeding.

**Note:** Do not assume that every input type supports the same validation conditions. Use the options displayed for the selected field type.

### 3.2.7 Custom Logic Tab

The Custom Logic tab provides additional field-level behaviour for supported fields. The controls shown depend on the selected input type.

<img width="1126" height="629" alt="Screenshot 2026-12-21 182353" src="https://github.com/user-attachments/assets/2cd949c8-12aa-4052-9fe2-fcc072c96968" />

#### A. Understanding Custom Logic

Custom Logic allows users to configure additional behaviour for a field when the standard configuration settings are not sufficient.

For lookup fields, the tab provides a **Data Mapping** switch and an editor area.

Data mapping can be enabled when the values returned by the lookup source need to be mapped into the form's expected data structure.

#### B. Data Mapping

Data mapping defines how information retrieved from a lookup source is assigned to the corresponding fields in the form.

For example, when an employee record is selected from a lookup field, the retrieved record may contain several properties. Data mapping can be used to assign the required properties, such as employee ID and employee name, to their corresponding form fields.

When configuring data mapping:

1. Open the field configuration panel.
2. Select **Custom Logic**.
3. Review the controls displayed for the selected input type.
4. For a supported lookup field, enable **Data Mapping** if mapping is required.
5. Enter the mapping in the editor using the expected format.
6. Save the field configuration.
7. Test the lookup and confirm that the expected values are populated.

#### C. Example of Lookup Field Data Mapping

Imagine a lookup field that retrieves an employee record.

The source record may contain several properties, while the form needs only the employee name and employee ID.

Data mapping can be used to map the source data to the values expected by the form.

For example:

| Source Record Property | Target Form Field |
|---|---|
| Employee ID | Employee ID |
| Employee Name | Employee Name |

After selecting an employee from the lookup field, the corresponding employee ID and employee name can be populated in the target fields based on the configured mapping.

**Note:** The actual mapping syntax and available data properties depend on the platform's supported Custom Logic interface. Use the expected syntax and data structure provided by the application.

Incorrect mapping or code may cause unexpected behaviour or errors. Test the configured lookup and confirm that the expected values are populated.

### 3.2.8 Saving Field Configuration

After completing the required settings across the Configuration, Visibility Rule, Field Validation, and Custom Logic tabs, save the field configuration.

Before saving, review the following:

1. Confirm that the field name is meaningful and unique.
2. Verify that the correct input type has been selected.
3. Check the field label and description.
4. Review the mandatory, read-only, and hidden settings.
5. Verify the visibility conditions, if configured.
6. Check the validation rules and messages, if configured.
7. Verify the custom logic or data mapping, if configured.

After reviewing the settings, select the available save or add action in the field configuration panel.

The configured field is then added to the selected section and can be used as part of the module's form configuration.

Open Preview to verify that the field is displayed correctly and that its configured behaviour works as expected. 



## 3.3 Configuring the landing table

Table Configuration allows users to customize the fields displayed in the landing table of a selected business module.

It provides options to select the required table, choose the table data view, add or remove displayed fields, and control whether fields are available for filtering.

Users can access this configuration by selecting the **Table Configuration** option on the Fields module configuration page.

When users select this option, the application opens the Table Configuration panel.

<img width="1127" height="624" alt="Screenshot 2026-12-17 081706" src="https://github.com/user-attachments/assets/2aedb573-358e-4f33-a444-9a71c4a294e8" />

### 3.3.1 Purpose of Table Configuration

Table Configuration helps users customize the presentation of records within a module's landing table.

It provides the following capabilities:

- Select the table view to configure.
- Choose the data view for the selected table.
- Select the fields to display in the table.
- Control which fields are available for filtering.
- Organize the fields displayed in the table.

### 3.3.2 Understanding the Table Configuration panel

The Table Configuration panel contains the following options.

#### A. Choose Table

The **Choose Table** dropdown allows users to select the landing table for which they want to configure the displayed fields.

For example, the interface may show **Landing table (All)** as the selected option.

This allows users to configure the fields displayed in the All records landing table.

#### B. Table Data View

The **Table Data View** dropdown allows users to select the data view associated with the selected table.

For example, the interface may show **Record view (Parent Order Level) table** as the selected option.

The selected data view determines the table structure for which the field configuration is being managed.

#### C. Available Fields

The **Available Fields** section displays the fields that can be added to the selected table.

Users can select the required fields from this section to include them in the table configuration.

Each available field is displayed with its field name and, where provided, its associated source path.

For example, the available fields may include:

- Contact details
- Choose contact
- Title
- Contact type
- First name
- Last name
- Email ID
- Cell phone

#### D. Table Fields

The **Table Fields** section displays the fields selected for inclusion in the landing table.

These fields determine which information is displayed as columns in the table.

For example, the selected table fields may include:

- ID
- Opportunity name
- Account name
- Status
- Site Address

Each table field displays its associated source configuration.

The drag handle displayed beside each field allows users to change the field order within the table.

This helps users arrange the table columns according to their requirements.

### 3.3.3 Adding and organizing table fields

Users can configure the landing table by selecting the required fields from the **Available Fields** section.

The selected fields are included in the **Table Fields** section.

Users can organize the selected fields using the available ordering controls.

This allows users to determine which information should appear in the table and how the columns should be arranged.


### 3.3.5 Saving table configuration

After completing the required table configuration, users can select one of the following actions:

- **Save:** Saves the configured table fields and filter settings.
- **Cancel:** Closes the Table Configuration panel without saving the current changes.

## 3.4 Saving and publishing module configuration

After completing the Fields module configuration, users can save the changes to make the configured settings available according to the application's publishing workflow.

The **Save** option is available on the Fields module configuration page. It is used to save the completed configuration for the selected business module.

<img width="1124" height="623" alt="Screenshot 2026-12-17 082159" src="https://github.com/user-attachments/assets/f723907c-8604-4848-aa63-95d6c7349c92" />

### 3.4.1 Reviewing the configuration before publishing

Before saving or publishing the configuration, users should review the completed settings to ensure that all required details have been provided.

The following items should be checked:

- **Segments:** Verify the segment names, icons, positions, table types, and schema names.
- **Tabs:** Ensure that the required tabs are configured.
- **Sections:** Check that sections are organized under the appropriate tabs.
- **Fields:** Verify field names, labels, input types, and other field properties.
- **Visibility Rules:** Review the conditions controlling field visibility.
- **Field Validation:** Verify the configured validation conditions and messages.
- **Custom Logic:** Review any custom logic added to sections or fields.
- **Table Configuration:** Confirm that the required table fields and filter options are configured correctly.

Reviewing these settings helps ensure that the module configuration is complete and consistent before it is applied.

After the save or publishing process is completed successfully, the configured changes become available according to the application's publishing workflow.

## 3.5 Viewing and using configured fields

After saving and publishing the Fields module configuration, users can access the configured fields through the supported views of the selected business module.

The fields are displayed according to their configuration settings, including input type, mandatory status, visibility rules, read-only settings, and other properties.

For example, when fields are configured for the Opportunity module, users can access them while creating or editing an opportunity record.

### 3.5.1 Viewing fields in the Create view

The Create view allows users to enter information when creating a new record in the selected business module.

When users open the Create page, the configured fields are displayed within their respective tabs and sections according to the module configuration.

Users can interact with the fields based on their configured input types.

For example:

- **Text fields:** Allow users to enter text.
- **Radio Select fields:** Allow users to select one option from the available choices.
- **Multi Line Text fields:** Allow users to enter longer descriptions.
- **Dropdown fields:** Allow users to select an option from a list.
- **Date fields:** Allow users to select a date.

The fields also follow their configured properties and conditions.

For example:

- Fields marked as **Mandatory** require users to provide a value before submitting the form.
- Fields with configured **Visibility Rules** are displayed or hidden based on the specified conditions.
- Fields configured as **Read Only** cannot be modified by users.
- Fields with **Tooltips** provide additional information when users interact with the associated information icon.

### 3.5.2 Viewing fields in the Edit view

The Edit view allows users to view and update information associated with an existing record.

When users open an existing record for editing, the configured fields are displayed according to their respective tabs, sections, and field properties.

The previously saved values are displayed in the corresponding fields, allowing users to review the existing information.

Users can update the field values where editing is permitted.

For example:

- Text fields allow users to modify the existing text.
- Dropdown fields allow users to select another available option.
- Date fields allow users to update the selected date.
- Multi Line Text fields allow users to modify the existing description.

Fields configured as **Read Only** cannot be modified by users through the form.

Visibility rules and field validation settings also apply according to their configured conditions.

### 3.5.3 Viewing fields in the landing table

The landing table displays records belonging to the selected business module.

Fields configured through **Table Configuration** can be displayed as columns in the landing table.

The displayed columns depend on the fields selected in the **Table Fields** section and their configured order.

For example, the landing table may display the following columns:

- ID
- Opportunity Name
- Account Name
- Status
- Site Address

Users can view the configured information for the available records directly in the landing table.

Fields enabled through the **Show in Filter** option can also be made available for filtering records.

This allows users to narrow down the displayed records based on the available filter fields.

### 3.5.4 Example – Opportunity module

Consider an Opportunity module configured with the following fields:

- Customer Type
- Description
- Estimated Value
- Close Date

These fields can be organized into the required tabs and sections using the Fields module configuration.

**A. Viewing fields in the Create view**

When a user opens the Create Opportunity page, the configured fields are displayed within their respective sections.

The user can enter or select the required information based on the input type of each field.

For example:

- Customer Type allows the user to select the required customer category.
- Description allows the user to enter details about the opportunity.
- Estimated Value allows the user to enter the expected value.
- Close Date allows the user to select the expected closing date.

**B. Viewing fields in the Edit view**

After an Opportunity record has been created, the user can open the record in the Edit view.

The previously saved field values are displayed in their respective fields.

Users can review or modify the information depending on the field configuration and editing permissions.

**C. Viewing fields in the landing table**

The Opportunity landing table displays the fields selected through Table Configuration.
<img width="1127" height="628" alt="Screenshot 2026-12-22 000357" src="https://github.com/user-attachments/assets/d122add2-49d4-439a-aa13-40aa96ef8856" />

For example, the table may display the Opportunity Name, Account Name, Status, and other selected fields as columns.

Users can view the configured information and use the available filter options to find relevant opportunity records.

This example demonstrates how the Fields module configuration controls the presentation of information across the Create view, Edit view, and landing table of the Opportunity module.


# 4. Working of the Fields module framework

## 4.1 How the Fields framework works

The Fields module framework allows users to create, configure, and manage additional fields within a business module. It follows a schema-driven approach in which the application uses the saved field configuration to generate and display the required fields dynamically.

The framework connects field configuration, schema storage, schema retrieval, dynamic rendering, data handling, validation, and form submission to provide a flexible way of managing fields across different modules.

### 4.1.1 Field definition

Field definition is the initial stage of the Fields module framework. Users can create and configure fields by providing the required details, such as field name, input type, default value, and other available properties.

The configuration process is handled by `dynamicFieldDefinition.vue`, which manages the creation and modification of field definitions.

Users can organize fields within the configured structure using:

- **Segments:** Organize different areas of the module.
- **Tabs:** Separate information into different categories.
- **Sections:** Group related fields within a tab.
- **Fields:** Define the individual input elements displayed within a section.

For example, a user can create a field named `Contract Number`, select a text-based input type, and configure its mandatory status and other properties.

### 4.1.2 Schema creation and storage

After configuring the required fields, the application prepares the field configuration as a schema.

The schema contains the information required to identify each field and determine its properties, display type, validation settings, visibility conditions, and other configurations.

The configured schema is stored through the application's custom schema management process.

A simplified field configuration looks like this:

```javascript
{
    fieldName: "Contract Number",
    displayType: "input",
    type: "String",
    required: true,
    others: {
        isVisible: true
    }
}
```

This configuration describes a mandatory text input field named Contract Number.

### 4.1.3 Schema retrieval

When a user opens a module, the parent component retrieves the corresponding field schema.

The application uses the module-specific schema name to identify and retrieve the required configuration.

For example, when a user opens the Order module, the application retrieves the configured Order schema and prepares the fields for display.

The schema retrieval process uses the custom schema API:

```text
/customSchema/getSchema?module=<moduleSchemaName>
```

The response contains the schema configuration along with its associated metadata.

The parent component extracts the required schema information from the API response and prepares it for the dynamic field component.

### 4.1.4 Schema and data preparation

After retrieving the schema, the application prepares the field configuration and corresponding data payload.

The schema determines how each field should be displayed, while the data payload contains the actual values associated with those fields.

For a new record, the application initializes the required field values based on their configured properties and default values.

For an existing record, the application prepares the previously saved values so that they can be displayed in the corresponding fields.

The prepared schema and data are then passed to the dynamic field component for rendering.

### 4.1.5 Dynamic field rendering

Once the schema and data are prepared, the parent component passes them to `dynamicFieldsComponent.vue`.

The dynamic field component processes the configuration and identifies the appropriate UI component for each field.

For example:

| Configured field type | Corresponding UI element |
|---|---|
| Input | Text input |
| Number | Number input |
| Date | Date picker |
| Dropdown | Selection list |
| Multiselect | Multiple selection control |
| Checkbox | Checkbox input |
| Address | Address autocomplete component |
| Lookup | Lookup selection component |
| Table | Configured data table |

The component uses reusable input components and specialized child components to render the configured fields.

This allows different business modules to display fields based on their respective schema configurations without requiring a separate hardcoded form for every field.

### 4.1.6 User input and data updates

Once the fields are displayed, users can enter new information or update existing values.

The dynamic field component handles input events and updates the corresponding field data.

Depending on the field type, the component uses appropriate methods to process the changes.

Examples include:

- `updateFieldValue()` for standard field value updates.
- `changeValueForObject()` for object-based field values.
- `changeValueForStatus()` for status field changes.
- `receivedAddressData()` for address information.
- `handleLookupSelectedValue()` for lookup selections.

The updated information is maintained within the field data structure and can be communicated to the parent component.

### 4.1.7 Validation and form submission

Before the form is submitted, the application processes the configured field values and checks the applicable validation conditions.

The framework supports mandatory field validation, configured field validation rules, and visibility-related conditions.

The dynamic field component communicates its validation status to the parent component through the `is-validation-error-form` event.

The parent component maintains the validation state and can prevent submission when the required validation conditions are not satisfied.

After successful validation, the parent component prepares the required data and passes it through the module's existing create or update process.

The module's existing submission logic then handles saving or updating the record.

### 4.1.8 Overall workflow

The following diagram represents the general workflow of the Fields module framework, from field configuration to form submission.

```text
Field configuration
        |
        v
Schema creation and storage
        |
        v
Schema retrieval
        |
        v
Schema and data preparation
        |
        v
Dynamic field rendering
        |
        v
User enters or updates values
        |
        v
Field validation and data synchronization
        |
        v
Parent component processes the data
        |
        v
Form submission
        |
        v
Module data saved or updated
```


## 4.2 Configuration-driven architecture

The Fields module follows a configuration-driven architecture. Instead of manually creating every form field inside the module component, the application uses the saved field configuration to generate the required fields dynamically.

This approach separates field configuration from the rendering logic and allows supported field changes to be managed through the configuration interface.

To understand this architecture, it is useful to compare the traditional non-configuration-driven approach with the configuration-driven approach used by the Fields module framework.

### 4.2.1 Non-configuration-driven architecture

In a non-configuration-driven approach, developers manually define individual fields inside the application component.

For example:

```html
<input type="text" placeholder="Enter name" />

<input type="number" placeholder="Enter quantity" />

<input type="date" />
```

In this approach, the field structure is directly defined inside the component.

Each field is created using the required HTML elements and application logic. Adding or modifying fields generally requires changes to the application code.

For example, if a new field needs to be added to an existing form, the developer must update the component, define the required input element, and implement the corresponding behaviour.

This approach can become difficult to maintain when multiple business modules require different field structures.

### 4.2.2 Configuration-driven architecture

In a configuration-driven approach, field details are maintained in a schema instead of defining every field directly inside the module component.

The application reads the schema and displays the corresponding fields using a reusable dynamic component.

For example:

```javascript
const schemaPayload = {
    generalInfo: {
        type: "Object",
        schema: {
            contractNumber: {
                fieldName: "Contract Number",
                displayType: "input",
                type: "String",
                required: true
            },
            contractDate: {
                fieldName: "Contract Date",
                displayType: "date",
                required: false
            }
        }
    }
};
```

In this example, the schema defines two fields:

- **Contract Number:** Configured as a text input field and marked as mandatory.
- **Contract Date:** Configured as a date field and marked as optional.

The dynamic field component processes the configuration and displays the corresponding input elements.

When users add or modify supported field settings through the configuration interface, the application can use the updated schema to determine how the fields should be displayed.

This approach allows different business modules to use the same dynamic rendering mechanism with different field configurations.

### 4.2.3 Comparison between both architectures

The following table highlights the differences between non-configuration-driven and configuration-driven architectures.

| Non-configuration-driven architecture | Configuration-driven architecture |
|---|---|
| Fields are manually defined in components. | Fields are defined through configuration. |
| Changes may require code modifications. | Supported changes can be managed through configuration. |
| Field structure is closely connected to component code. | Field structure is separated from rendering logic. |
| Individual field implementations may be repeated. | Reusable components can render different field types. |
| Field behaviour is generally controlled through code. | Supported behaviour can be controlled through field configuration and rules. |
| Different forms may require separate field implementations. | Different modules can use a common rendering mechanism with different schemas. |

The configuration-driven approach improves reusability and reduces the need for repeated field definitions in individual module components.

### 4.2.4 Schema payload

The schema payload contains the configuration details of the fields.

In the Fields module framework, the schema is organized using a hierarchical structure containing sections and their associated field definitions.

The top-level schema contains section keys such as `generalInfo` and `contactDetails`. Each section contains its own schema, which defines the fields available within that section.

A simplified example is:

```javascript
const schemaPayload = {
    generalInfo: {
        type: "Object",
        others: {
            name: "General Info"
        },
        schema: {
            contractNumber: {
                fieldName: "Contract Number",
                displayType: "input",
                type: "String",
                required: true,
                others: {
                    isVisible: true
                }
            },
            contractDate: {
                fieldName: "Contract Date",
                displayType: "date",
                required: false,
                others: {
                    isVisible: true
                }
            }
        }
    }
};
```

In this example, `generalInfo` represents a section containing two field definitions.

The schema contains information such as:

- **Section name and structure:** Identifies the section and organizes its associated fields.
- **Field name:** Identifies the configured field.
- **Field type:** Specifies the data type associated with the field.
- **Display type:** Determines the type of UI element used to render the field.
- **Mandatory or required settings:** Specifies whether the field requires a value.
- **Default values and field options:** Defines initial values or available selection options.
- **Visibility configuration:** Determines whether the field should be displayed based on configured conditions.
- **Validation settings:** Contains applicable validation conditions and messages.
- **Additional field properties:** Stores other settings associated with the field.

The dynamic field component uses these configurations to determine how the fields should be displayed and managed.

### 4.2.5 Data payload

The data payload contains the actual values associated with the configured fields.

It is used to display existing information and process values entered or updated by users.

For example:

```javascript
const dataPayload = {
  generalInfo: {
    // Read by dynamicFieldsComponent via dataChunk[field.fieldName]
    "Contract Number": "CNT-1001",
    "Contract Date": "2026-12-21",

    // Read by schema-key lookups (getRawValue / table getters)
    contractNumber: "CNT-1001",
    contractDate: "2026-12-21"
  },

  // Optional top-level metadata (not part of schema but harmless)
  _id: "CTR-2026-0001",
  displayID: "CTR-2026-0001"
};
```

In this example, the data payload contains the values corresponding to the Contract Number and Contract Date fields.

The framework accesses field values using the configured `fieldName` property.

For example:

```javascript
dataChunk[field.fieldName]
```

This expression allows the component to retrieve the corresponding field value using the field name defined in the schema.

The data payload is used in different scenarios:

- **Create view:** Holds the initial or default values for a new record.
- **Edit view:** Contains previously saved values associated with an existing record.
- **User updates:** Holds the values entered or modified by users during form interaction.

The data payload provides the information that is displayed and updated through the dynamically rendered fields.

### 4.2.6 Relationship between schema and data

The schema payload and data payload work together to render and manage the configured fields.

The schema defines the field structure and behaviour, while the data payload contains the corresponding field values.

The dynamic field component uses both payloads to determine what should be displayed and what information should be associated with each field.

For example, consider the following schema and data payloads.

**Schema payload:**

```javascript
const schemaPayload = {
    generalInfo: {
        type: "Object",
        schema: {
            contractNumber: {
                fieldName: "Contract Number",
                displayType: "input",
                type: "String",
                required: true
            },
            contractDate: {
                fieldName: "Contract Date",
                displayType: "date",
                required: false
            }
        }
    }
};
```

**Data payload:**

```javascript
const dataPayload = {
  generalInfo: {
    "Contract Number": "CNT-1001",
    "Contract Date": "2026-12-21",

    contractNumber: "CNT-1001",
    contractDate: "2026-12-21"
  },

  _id: "CTR-2026-0001",
  displayID: "CTR-2026-0001"
};
```

The relationship between these payloads can be understood as follows:

| Schema configuration | Corresponding data value |
|---|---|
| Contract Number | CNT-1001 |
| Contract Date | 2026-12-21 |

The schema identifies the fields and defines how they should be displayed. The data payload provides the values that appear in those fields.

The relationship works through the field identification configured in the schema. In the example, the `fieldName` property is used to access the corresponding value from the data payload.

The overall process is:

1. The application retrieves the schema configuration for the selected module.
2. The application prepares the corresponding data payload.
3. The dynamic field component processes the schema to identify the fields and their display properties.
4. The component uses the data payload to populate the corresponding fields.
5. When users enter or modify information, the field values are updated in the data structure.
6. The parent component processes the updated data through the module's existing submission workflow.

This relationship allows the Fields module framework to use a common dynamic rendering mechanism while supporting different field structures and data values across business modules.


## 4.3 Dynamic field rendering

Dynamic field rendering allows the application to display fields based on the saved configuration rather than relying on individually hardcoded form elements.

The parent component prepares the required information, and `dynamicFieldsComponent.vue` processes that information to generate the corresponding UI elements.

This approach allows the same dynamic field component to render different field structures based on the schema and data provided by different business modules.

### 4.3.1 Parent component

The parent component is responsible for preparing and managing the information required by the dynamic field component.

In the Order module, `order-overview-v2.vue` is an example of a parent component involved in managing the order form.

Its responsibilities include:

- Retrieving the required schema.
- Preparing the existing or initial field data.
- Passing the schema and data to the dynamic field component.
- Receiving field-related events.
- Managing validation and dependent visibility processes.
- Handling the form's create or update process.

The parent component also provides the necessary module context and additional configuration properties required by the dynamic field component.

For example, the parent component retrieves the Order schema and prepares the corresponding data before passing them to `dynamicFieldsComponent.vue`.

### 4.3.2 Dynamic field component

The `dynamicFieldsComponent.vue` component acts as a reusable child component that processes the field configuration and displays the corresponding UI elements.

It receives the following important properties from the parent component:

| Property | Purpose |
|---|---|
| `schema-payload` | Contains the configured schema and field definitions. |
| `schema-filter` | Identifies the active section to be rendered. |
| `data-payload` | Contains the current record data. |
| `custom-options` | Provides additional or overridden field options. |
| `variables` | Provides index or repeated-section context. |
| `layout` | Controls the section's column layout. |
| `edit-mode` | Controls the field's editable or read-only behaviour. |
| `validate-all-fields` | Triggers validation across the section's fields. |
| `module` | Provides the module context. |

The component uses these properties to determine which section and fields should be processed.

Based on the received configuration, it prepares the required field information and renders the appropriate input components.

### 4.3.3 Section-based field processing

The schema is organized into sections, and the dynamic field component processes the fields associated with the active section.

The `schema-filter` property identifies the section that needs to be rendered.

For example:

```html
<dynamic-fields-component
    :schema-payload="schemaPayload"
    :schema-filter="'generalInfo'"
    :data-payload="dataPayload"
/>
```

Here:

- `schema-payload` provides the complete section-based configuration.
- `schema-filter` identifies the `generalInfo` section.
- `data-payload` provides the corresponding field values.

The component uses the section key to access its field definitions and prepare the rendering structure.

This allows the application to render one section at a time instead of processing every section as a separate form.

### 4.3.4 Field rendering process

The component processes the field configuration and determines the appropriate UI element based on `displayType`.

The following table provides examples of supported field types and their corresponding components.

| Configured field type | Rendering component or control |
|---|---|
| Input | `hlx-input` |
| Dropdown | `hlx-select` |
| Multiselect | `hlx-select` / multiselect control |
| Status | `hlx-status` |
| User | `hlx-select` |
| Radio | `hlx-input` with radio buttons |
| Cascader | `hlx-cascader` |
| Lookup | `lookupComponent.vue` |
| Address | `addressComponent.vue` |
| Table | `hlx-table` |
| Pricing table | `pricing-table-component` |
| Pricing summary | `pricingSummaryComponent` |
| Cards | `hlx-card` |
| Document list | Document list rendering component |

The component also supports specialized field types such as collections, uploads, formula fields, buttons, and reference links.

The rendering process uses the configured field properties to determine which component should be displayed and how it should behave.

### 4.3.5 Field processing pipeline

The dynamic field component follows an internal processing sequence before displaying the configured fields.

The general process is:

1. The component receives the schema and data payload.
2. Schema and data changes trigger the relevant watchers.
3. The `processData()` method initiates field processing.
4. The `processFields()` method processes the fields associated with the active section.
5. Field options and additional metadata are prepared.
6. Option-bearing fields are processed using the available normalization helpers.
7. Visibility conditions are evaluated.
8. The component identifies the appropriate rendering control using `displayType`.
9. The configured fields are displayed in the form.

The component uses `leftLists[schemaFilter]` and `rightLists[schemaFilter]` to process the fields associated with the selected section.

These structures help organize fields according to the configured section layout, such as one-column or two-column arrangements.

The processing pipeline ensures that the configured fields are prepared before they are displayed to the user.

### 4.3.6 Passing schema and data through props

The parent component passes the required schema and data to the dynamic field component using Vue props.

For example:

```html
<dynamic-fields-component
    :schema-payload="schemaPayload"
    :schema-filter="sectionKey"
    :data-payload="dataPayload"
    :module="module"
/>
```

In this example:

- `schema-payload` passes the field configuration.
- `schema-filter` identifies the section to be rendered.
- `data-payload` passes the corresponding record data.
- `module` provides the business module context.

The child component receives these properties and uses them to render and manage the configured fields.

The actual component also receives additional properties and event handlers depending on the module's requirements.

This parent-to-child communication allows the dynamic field component to remain reusable while the parent component manages module-specific data and operations.

## 4.4 Communication between parent and child components

The parent and child components communicate to exchange field configuration, field values, and processing information.

In Vue, this communication is handled using props and custom events.

### 4.4.1 Parent-to-child communication using props

Props are used to pass information from a parent component to a child component.

The parent component passes the schema, data, active section, and other required configuration properties to `dynamicFieldsComponent.vue`.

For example:

```html
<dynamic-fields-component
    :schema-payload="schemaPayload"
    :schema-filter="sectionKey"
    :data-payload="dataPayload"
    :validate-all-fields="validateAllFields"
/>
```

The child component receives these properties through its declared props.

The following are examples of the component's actual prop definitions:

```javascript
props: {
    schemaPayload: {
        type: Object,
        default: () => ({})
    },
    schemaFilter: {
        type: String,
        default: ""
    },
    dataPayload: {
        type: Object,
        default: () => ({})
    },
    validateAllFields: {
        type: Boolean,
        default: false
    }
}
```

These properties allow the child component to access the information prepared by the parent component.

### 4.4.2 Child-to-parent communication using events

When a field changes or a particular operation is performed, the child component can communicate the information to the parent component through Vue custom events.

The dynamic field component supports events such as:

| Event | Purpose |
| ----- | ------- |
| `is-validation-error-form` | Communicates the section's validation error state. |
| `loader` | Communicates the component's loading state. |
| `has-dep-vis-rule` | Indicates that dependent visibility rules need to be processed. |
| `additional-lookup-attribute` | Communicates additional lookup attributes. |
| `emit-from-table-cta` | Communicates a table call-to-action event. |

For example, the parent component can listen for validation changes:

```html
<dynamic-fields-component
    :schema-payload="schemaPayload"
    :schema-filter="sectionKey"
    :data-payload="dataPayload"
    @is-validation-error-form="validationError"
/>
```

The parent component handles the event using its corresponding method.

```javascript
validationError(event, index, sectionKey, type, moduleLabel) {
    const key = typeof sectionKey === "string" && sectionKey
        ? sectionKey
        : "__general";

    this.validationPayload[key] = !!event;
}
```

The method maintains the validation status for the corresponding section.

### 4.4.3 Data synchronization

Data synchronization ensures that the updated field values are available for further processing.

The general process is:

1. The parent passes the field configuration and existing data to the child.
2. The child displays the configured fields.
3. The user enters or updates a value.
4. The dynamic field component processes the input.
5. The corresponding field value is updated in the component's data structure.
6. The component triggers applicable dependent rules and events.
7. The parent component handles the required processing and submission operations.

The framework uses field-specific methods to handle different data types and input events.

### 4.4.4 Parent and child communication flow

The following flow illustrates how information is exchanged between the parent component and the dynamic field component.

```text
          Parent component
                 |
                 | Props
                 v
     Dynamic field component
                 |
                 v
       Configured fields displayed
                 |
                 v
        User updates a field
                 |
                 v
       Field value processing
                 |
                 | 
                 v
          Parent component
                 |
                 v
       Validation and processing
                 |
                 v
         Updated form data
```

Props and events help separate the responsibilities of the parent and child components while allowing them to work together.## 3.5 Field validation and visibility rules

The Fields module supports field-level configuration that controls how a field behaves within the form.

Two important aspects of this configuration are field validation and field visibility.

## 4.5 Field validation and visibility rules

Field validation and visibility rules control how configured fields behave within a module. Field validation checks whether the entered information satisfies the configured conditions, while visibility rules determine whether a field should be displayed based on specific conditions.

These features allow users to configure field behaviour without manually creating separate validation and visibility logic for every field.

### 4.5.1 Field validation

Field validation determines whether the user has entered the required information according to the configured conditions.

The framework supports mandatory field validation and additional validation conditions configured through the Field Validation tab.

For example, a field can be configured as mandatory using the `required` property.

```javascript
{
    fieldName: "Contract Number",
    displayType: "input",
    required: true
}
```

In this example, the Contract Number field is configured as a mandatory field.

The component evaluates the field's value and applies the configured validation conditions.

### 4.5.2 Field validation configuration

The Field Validation tab allows users to configure conditions and corresponding validation messages.

The configuration can contain:

- Validation enablement.
- Condition definitions.
- Field comparison conditions.
- Validation messages.
- Language-specific validation messages.

The field configuration may also contain properties such as:

| Property | Purpose |
| -------- | ------- |
| `required` | Determines whether the field is mandatory. |
| `others.validationMessage` | Contains the configured validation message. |
| `others.showValidation` | Controls the display of the validation message. |

The framework uses these configurations to determine whether the field is valid and whether an error message should be displayed.

### 4.5.3 Section-level validation

The dynamic field component communicates the validation status of a section through the `is-validation-error-form` event.

The parent component receives the Boolean validation status and maintains it in `validationPayload`.

For example:

```javascript
data() {
    return {
        validationPayload: {}
    };
}
```

The parent component can use this information to identify sections containing validation errors.

This allows the module to check the validation state of the configured sections before processing form submission.

### 4.5.4 Field visibility

Field visibility determines whether a configured field should be displayed to the user.

Not every configured field needs to be displayed in every situation. Some fields may depend on other field values or configuration conditions.

For example:

- A delivery-related field may be displayed only when delivery is required.
- A customer-specific field may be displayed only for a particular customer type.
- An additional field may remain hidden until a configured condition is satisfied.

The framework uses visibility-related properties and conditions to control the display of fields.

### 4.5.5 Visibility conditions

The Visibility Rule tab allows users to configure conditions that determine when a field should be displayed.

The configuration can include:

- Visibility rule enablement.
- Matching conditions using All or Any.
- Field comparison conditions.
- Configured actions such as Show field.

A simplified field configuration looks like this:

```javascript
{
    fieldName: "Delivery Instructions",
    displayType: "textarea",
    required: false,
    others: {
        isVisible: true
    }
}
```

The dynamic field component checks the visibility properties using the following condition:

```javascript
field.show && field?.others?.isVisible
```

This condition checks whether:

- `field.show` is true.
- `field.others.isVisible` is true.

When both conditions are satisfied, the field is eligible for rendering.

The component also supports dependent visibility rules. When a field change affects another field's visibility, the component can communicate this through the `has-dep-vis-rule` event and the parent's `update-vis-rule` callback.

### 4.5.6 Difference between validation and visibility

| Property | Field validation | Field visibility |
| -------- | ---------------- | ---------------- |
| Purpose | Checks whether the entered value meets configured conditions. | Controls whether the field is displayed. |
| Main concern | User input. | Field display. |
| Configuration | Field Validation tab. | Visibility Rule tab. |
| Example | A mandatory Contract Number must contain a value. | Delivery Instructions are displayed only when delivery is required. |
| Effect | Can prevent form submission when validation fails. | Controls whether a field is displayed. |

Validation and visibility are separate concepts. A field can be visible but optional, visible and mandatory, or hidden based on its configured conditions.

## 4.6 Custom logic and data mapping

The Fields module supports additional logic to control field behaviour and process field-related information.

This logic helps the application handle requirements that cannot be managed through basic field configuration alone.

### 4.6.1 Field-level custom logic

Field-level custom logic is associated with an individual field.

It allows users to configure additional behaviour based on field values, conditions, and other available configuration properties.

Examples include:

- Showing or hiding a field based on another field's value.
- Applying conditions to a field.
- Handling specific field-related behaviour.
- Controlling field values based on configured logic.

For example, a field may be displayed only when the selected Customer Type is Business.

The application evaluates the configured conditions and determines whether the corresponding field should be displayed.

### 4.6.2 Section-level and schema-level logic

Additional logic can also be associated with a section or the overall schema configuration.

This allows the application to execute logic related to multiple fields or specific module operations.

Examples include:

- Managing relationships between fields.
- Controlling section-specific behaviour.
- Executing configured logic during component initialization.
- Applying status transition conditions.
- Handling modal lifecycle events and button actions.

The framework uses the `executeJSLogic()` method to execute configured JavaScript logic.

### 4.6.3 Custom logic execution

The parent component provides the `executeJSLogic(payload)` method to execute the configured JavaScript logic.

A simplified representation of its implementation is:

```javascript
async executeJSLogic(payload) {
    const body = payload.trim();

    const asyncFunction = new Function(
        "DMNAxiosInstance",
        "MLTAxiosInstance",
        "UPCAxiosInstance",
        `"use strict"; return (async function() {
            ${body}
        }).call(this);`
    ).bind(this);

    await asyncFunction(
        DMNAxiosInstance,
        MLTAxiosInstance,
        UPCAxiosInstance
    );
}
```

The method executes the configured script within the parent component's context and provides the required Axios instances.

It is used for configured operations such as:

- Modal lifecycle events.
- Primary and secondary modal button logic.
- Schema-level status transition rules.
- On-load creation logic.

Custom scripts must be treated as executable application logic and should be configured and reviewed carefully.

### 4.6.4 Data mapping

Data mapping is the process of connecting the configured field information with the data structure used by the application.

The schema describes the field configuration, while the data payload contains the corresponding values.

The framework uses the configured `fieldName` to access the associated field value.

For example:

**Schema payload**

```javascript
{
    fieldName: "Contract Number",
    displayType: "input",
    required: true
}
```

**Data payload**

```javascript
{
    "Contract Number": "CNT-1001"
}
```

The schema identifies the field and its configuration. The data payload contains the corresponding value.

The dynamic field component uses this relationship to display and update the field information.

### 4.6.5 Updating field values

When a user enters or changes a value, the dynamic field component processes the input and updates the corresponding data.

A simplified representation is:

```javascript
updateFieldValue(field, value) {
    this.dataChunk[field.fieldName] = value;
}
```

The actual framework contains additional processing methods for different field types.

Examples include:

| Method | Purpose |
| ------ | ------- |
| `updateFieldValue()` | Updates standard field values. |
| `changeValueForObject()` | Handles object-based field values. |
| `changeValueForStatus()` | Handles status field changes. |
| `receivedAddressData()` | Processes address information. |
| `handleLookupSelectedValue()` | Processes lookup selections. |

After updating a value, the component can trigger dependent visibility and other configured rules through `hasRuleTrigger()`.

### 4.6.6 Data preparation and initialization

Before displaying the fields, the application prepares the schema and corresponding field values.

The parent component retrieves the schema and initializes the data required by the dynamic field component.

For a new record, the application creates an initial data structure based on the configured field types.

For an existing record, it prepares the previously saved data.

The framework uses different default values depending on the field type.

| Field type | Initial value |
| ---------- | ------------- |
| Multiselect, tags, collection, cards | `[]` |
| Checkbox, switch, single checkbox | `false` |
| Lookup, user, date, number, currency | `` |
| Address and postal address | Address object or `` |
| Reference-array sections | `[]` |
| Text, textarea, password, email, status | `''` |

The exact initialization depends on the field configuration and the module's existing data structure.

### 4.6.7 Picklist and reference data preparation

Some fields use predefined reference data instead of maintaining their options directly inside the schema.

For example, a dropdown or status field may contain an `optionRef` property that identifies the reference data to be retrieved.

The framework uses the global helper `getReferenceData()` to retrieve the corresponding options.

The reference key follows the convention:

```javascript
CFD_<optionRef>
```

For example:

```javascript
const raw = await this.getReferenceData(
    `CFD_${field.optionRef}`
);
```

The retrieved reference data is processed and assigned to the field's `options` property before rendering.

The `capitalizeAndSort()` helper is also used during field processing to normalize option information.

This preparation ensures that option-based controls have the required data when they are displayed.

### 4.6.8 Important methods and properties

| Method or property | Purpose |
| ------------------ | ------- |
| `processData()` | Initiates field data processing. |
| `processFields()` | Processes field configurations for the selected section. |
| `getReferenceData()` | Retrieves configured reference data. |
| `capitalizeAndSort()` | Normalizes and sorts field options. |
| `executeJSLogic()` | Executes configured JavaScript logic. |
| `updateFieldValue()` | Handles standard field value updates. |
| `changeValueForObject()` | Handles object-based field updates. |
| `changeValueForStatus()` | Handles status field updates. |
| `receivedAddressData()` | Processes address field information. |
| `handleLookupSelectedValue()` | Processes lookup selections. |
| `schemaPayload` | Contains the field configuration. |
| `dataPayload` | Contains the record data. |
| `dataChunk` | Holds the field data used by the dynamic component. |
| `schemaFilter` | Identifies the section to be processed. |
| `leftLists` / `rightLists` | Maintain field configurations for the section's rendering columns. |
| `field.show` | Represents an internal field display condition. |
| `field.others.isVisible` | Contains the configured visibility property. |

These methods and properties work together to retrieve, prepare, display, and update field information within the Fields module framework.

## 4.7 Supporting components and framework helpers

The Fields module framework uses additional components and global helper methods to manage navigation, field configuration, specialized input controls, and form-related operations.

These supporting components work together with `dynamicFieldsComponent.vue` and the parent module component to provide the required functionality.

### 4.7.1 dynamicFieldDefinition.vue

The `dynamicFieldDefinition.vue` component manages the field configuration interface in the Settings area.

It allows users to create and manage the structure of the module by configuring segments, tabs, sections, and fields.

The component maintains the field configuration and provides the interface for adding or modifying field properties.

Important internal properties include:

| Property | Purpose |
| -------- | ------- |
| `leftLists` | Maintains field configurations assigned to the left column. |
| `rightLists` | Maintains field configurations assigned to the right column. |
| `currentAddPanelFor` | Identifies the section currently being configured. |
| `fieldData` | Contains the field information being added or edited. |
| `editFieldMode` | Identifies whether an existing field is being edited. |

The component also handles duplicate field-name validation to prevent duplicate field names within the same section.

### 4.7.2 leftpannelComponent.vue

The `leftpannelComponent.vue` component manages the navigation structure of the module.

It displays the configured segments, tabs, and sections and allows users to switch between the available sections.

The parent component receives the selected section through the `value-name` event and updates the active section accordingly.

### 4.7.3 discardComponent.vue

The `discardComponent.vue` component handles unsaved changes when users attempt to leave or close a form.

It provides options to stay on the current form or discard the changes.

The parent component manages the dirty-check process by comparing the initial and updated data.

The global `customDiff()` helper is used to identify changes between the two data structures.

### 4.7.4 lookupComponent.vue

The `lookupComponent.vue` component provides lookup functionality for fields configured with the lookup display type.

It retrieves matching records using the configured API details and displays the available selections.

Its configuration can contain:

- API URL and request method.
- Target module.
- Search attributes.
- Minimum search characters.
- Maximum results.
- Single or multiple selection settings.
- Display and metadata properties.

The selected lookup information is communicated back to `dynamicFieldsComponent.vue` through component events.

### 4.7.5 addressComponent.vue

The address component is used to manage address-related fields such as site address, address, and postal address.

It is imported from:

```javascript
@/components/CM/autocompleteComponent.vue
```

It supports address autocomplete and processes address information based on the configured address properties.

The component receives the existing address value and field configuration through props.

It communicates address changes and related information through events such as:

- `address-data`
- `geopoint`
- `focus-out`
- `mount-emit`

The framework initializes address fields with the required address object structure or `null` to maintain compatibility with the address component.

### 4.7.6 Global mixin and plugin helpers

The Fields module framework uses global helper methods registered through `customPlugin.js` and `custom_logic.js`.

These methods provide reusable functionality across the framework components.

| Method | Purpose |
| ------ | ------- |
| `matchFromStatic()` | Retrieves static or language-specific labels. |
| `structuredCloneCustomPlugin()` | Creates a deep clone of objects. |
| `customDiff()` | Identifies differences between two data structures. |
| `formatText()` | Formats text and status-related strings. |
| `getReferenceData()` | Retrieves configured reference data. |
| `capitalizeAndSort()` | Processes and sorts field options. |
| `dataVisibilityPermission()` | Evaluates data visibility permissions. |
| `tableItemDVRuleCustomPlugin()` | Resolves data visibility access rules. |
| `getAccessQuery()` | Prepares access-related query information. |
| `validatePayload()` | Processes and normalizes data before submission. |
| `captalizeCustomerTypeCustomPlugin()` | Normalizes customer type casing. |
| `deCapitalizeCustomerTypeCustomPlugin()` | Converts customer type casing for the required data structure. |

These helpers reduce repeated implementations and provide common functionality across the Fields module framework.
