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

## 2.7 Managing Tabs

Tabs are used to divide a module form into different categories of information. They help users organize related information separately and make the form easier to navigate.

In the Custom Fields configuration page, users can work with tabs to organize the information required for a particular business module.

### 2.7.1 Purpose of Managing Tabs

Managing tabs helps users:

- Organize information into meaningful categories.
- Separate different types of information within a module.
- Improve the navigation and readability of module forms.
- Maintain a structured layout for custom fields.

### 2.7.2 Adding a Tab

Users can add a tab when a module requires a new category of information.

For example, in the Opportunity module, a separate tab can be used to organize information related to site details or product details.

When adding a tab, users should choose a meaningful name that clearly represents the information that will be organized under it.

### 2.7.3 Organizing Information Within a Tab

After creating a tab, users can organize its information by adding sections and placing related fields inside those sections.

For example:

- **Tab:** General Information
- **Section:** General Info
- **Fields:** Opportunity Name, Account Name, First Name

This structure helps users locate related information easily.

### 2.7.4 Managing Existing Tabs

Users may need to maintain existing tabs when the information requirements of a module change.

Depending on the options available in the application, tab management may include editing tab details, changing the organization of tabs, or removing tabs that are no longer required.

Before modifying or removing an existing tab, users should check whether it contains sections or fields that are still required.

## 2.8 Managing Sections

Sections are used to group related fields within a tab. They help organize information into smaller, meaningful groups, making module forms easier to understand and navigate.

For example, in the Opportunity module, the **General Information** tab may contain sections such as **Customer Type** and **General Info**. Each section can contain fields related to a particular category of information.

### 2.8.1 Purpose of Managing Sections

Managing sections helps users:

- Group related fields based on their purpose.
- Organize information within a tab.
- Improve the readability of module forms.
- Separate different categories of information.
- Make it easier to locate and maintain fields.

### 2.8.2 Adding a Section

Users can create a new section within a selected tab using the **Add Section** option available on the Custom Fields configuration page.

When users select Add Section, the application opens the Add Section page. This page contains two tabs:

1. Configuration
2. Custom Logic

Each tab provides different options for defining the section's layout and behaviour.
<img width="1125" height="625" alt="Screenshot 2026-12-17 073624" src="https://github.com/user-attachments/assets/7cbd4698-0658-4085-b948-205b2029c6e1" />

#### A. Configuration

The Configuration tab contains the settings required to define the section's layout, column names, and data arrangement.

**1. Select Section Layout**

This option determines how the fields within the section are arranged.

The dropdown provides two options:

- **One Layout:** Displays the section fields using a single-column layout.
- **Two Layout:** Displays the section fields using a two-column layout.

**2. Column Name – English**

Allows users to enter the column name in English.

**3. Column Name – French**

Allows users to enter the column name in French.

**4. Column Name – Spanish**

Allows users to enter the column name in Spanish.

These options allow users to define column names in different supported languages.

**5. Data Layout**

This option determines how the section's data is organized.

The available options are:

- **Single Section:** Used to configure a section that appears as a single section.
- **Repeatable Section:** Used when the section needs to support repeated sets of information.

**6. Show as Expandable Section**

This checkbox controls whether the section is displayed in an expandable format.

When enabled, users can expand or collapse the section to view or hide its contents.

#### B. Custom Logic

The Custom Logic tab provides an input area where users can write custom JavaScript logic for the section.

The input area supports Vanilla JavaScript, allowing users to define additional behaviour based on their requirements.

**Purpose:**
- Allows users to implement custom section-level logic.
- Supports JavaScript-based behaviour.
- Provides flexibility to extend the section's functionality beyond the standard configuration options.

Users should ensure that the JavaScript logic follows the application's supported implementation requirements.

### 2.8.3 Managing Existing Sections

Users may need to modify existing sections when the information requirements of a module change.

The Custom Fields configuration page provides section-level controls, such as editing and deleting sections.

- **Edit Section:** Used to modify the details of an existing section.
- **Delete Section:** Used to remove a section that is no longer required.

Before deleting a section, users should review the fields associated with it to avoid removing information that is still needed.

Managing sections helps users organize related fields within each tab. The Add Section page provides configuration options to control the section layout, multilingual column names, data arrangement, and expandable behaviour. It also provides a Custom Logic area for implementing additional behaviour using Vanilla JavaScript.

A well-organized section structure improves the presentation of information and makes module forms easier to use and maintain.

## 2.9 Adding and Configuring Custom Fields

Custom fields allow users to extend a business module by adding additional information fields according to their requirements.

Users can add a field within a section using the **Add Field** option on the Custom Fields configuration page. After selecting this option, the application opens the field configuration page.
<img width="1074" height="632" alt="add fields" src="https://github.com/user-attachments/assets/bfedbc33-16ee-4838-8819-c14961ca1329" />

The field configuration page contains four tabs:

1. Configuration
2. Visibility Rule
3. Field Validation
4. Custom Logic

Each tab provides different settings to define the field's properties, visibility conditions, validation rules, and additional behaviour.

### 2.9.1 Configuration

The Configuration tab contains the basic settings required to define a custom field and control how it appears in the module.
<img width="1127" height="623" alt="edit field" src="https://github.com/user-attachments/assets/aedc7f0e-b9a8-4179-bac2-11b378b4a96b" />

#### A. Field Name

Defines the unique name used to identify the field within the application.
<img width="1127" height="625" alt="Screenshot 2026-12-17 080303" src="https://github.com/user-attachments/assets/09d31835-f522-47b3-981c-6c3175d0b16d" />

For example, `customerType` can be used as the field name for a Customer Type field.

#### B. Source – Landing Table

The source settings define the field's source path for different landing table views.

The available fields are:

- **Source – Landing Table (All):** Defines the source path for the All view.
- **Source – Landing Table (Organization):** Defines the source path for the Organization view.
- **Source – Landing Table (Individual):** Defines the source path for the Individual view.

For example, the source path may be `.type.customerType`.

#### C. Label Name

Defines the display name shown to users when they view the field.

The configuration supports language-specific labels:

- **Label Name – English:** Defines the field label in English.
- **Label Name – French:** Defines the field label in French.

The available language fields allow the application to display field labels in supported languages.

#### D. Description

Allows users to enter a description explaining the purpose of the field.

The description can help users understand what information should be entered or selected.

#### E. Input Type

Determines the type of input control used to display the field in the module form.

For example, the screenshot shows **Radio Select** as the selected input type.

The available input types determine how users interact with the field, such as entering text, selecting an option, or choosing a date.

#### F. Select Label Position

Determines the position in which the field's option labels are displayed.

For example, the screenshot shows **Horizontal** as the selected label position.

#### G. Additional Field Settings

The Configuration tab also provides checkboxes to control specific field properties.

| Option | Description |
|---|---|
| Mandatory | Marks the field as required. |
| Hide Field | Controls whether the field is hidden in the form. |
| Hide Field in Create mode | Hides the field specifically in the Create view. |
| Read Only | Displays the field without allowing users to edit its value. |
| Tooltip Description | Provides additional explanatory information through a tooltip. |

#### H. Input Value Preference

This setting determines how the input options or values for a field are provided.

The available options are:

- **Enter Manually:** Allows users to provide the input values manually.
- **Choose from Picklist:** Allows users to select values from a configured picklist.
- **Dynamic:** Allows input values to be provided dynamically.

#### I. Values

The Values area allows users to add the options that should be available for selection in the field.

For example, a Customer Type field may contain options representing different customer categories.

#### J. Enable Sort

This checkbox enables sorting for the configured field values.

### 2.9.2 Visibility Rule

The Visibility Rule tab allows users to define conditions that control when a custom field should be displayed.

A visibility rule can be enabled or disabled using the toggle provided on the page.

The page displays the field name and input type for reference while configuring the rule.
<img width="1124" height="626" alt="Screenshot 2026-12-17 080426" src="https://github.com/user-attachments/assets/ac5e021e-52ae-4e74-beb8-130663befc57" />

#### A. Enable Visibility Rule

The toggle controls whether the visibility rule is active.

When enabled, the configured conditions determine the field's visibility.

#### B. Condition Matching

The **When** option determines how multiple conditions are evaluated.

The available matching options shown in the interface include:

- **All:** Requires all configured conditions to match.
- **Any:** Allows the rule to match when at least one configured condition matches.

#### C. Rule Configuration

Each rule allows users to select a field and define a condition for evaluating its value.

For example, the screenshot shows:

- Field: Contact type
- Condition: Is empty

This means the rule checks whether the selected Contact type field has an empty value.

#### D. Add Condition

The **Add Condition** option allows users to add additional conditions to the visibility rule.

Multiple conditions can be combined using the selected All or Any matching option.

#### E. Action

The final dropdown determines the action to perform when the configured conditions are satisfied.

The screenshot shows **Show field** as the selected action.

This allows users to control whether the custom field is displayed based on the configured conditions.

### 2.9.3 Field Validation

The Field Validation tab allows users to define conditions for validating the value entered or selected in a custom field.

These rules help ensure that the information provided by users meets the configured requirements.

A toggle is available to enable or disable field validation.
<img width="1125" height="626" alt="Screenshot 2026-12-17 080545" src="https://github.com/user-attachments/assets/970d8279-96dc-42f0-a1bb-dc38012e1d4a" />

#### A. Enable Field Validation

The toggle controls whether the configured validation rules are active.

When enabled, the application evaluates the configured validation conditions.

#### B. Rule Configuration

Users can select a condition to determine when validation should be applied.

For example, the screenshot shows **Is empty** as the selected condition.

This condition checks whether the field has been left without a value.

#### C. Validation Message – English

Allows users to enter the validation message displayed in English when the configured validation condition is met.

The screenshot indicates that this field is mandatory.

#### D. Validation Message – French

Allows users to provide the corresponding validation message in French.

This supports displaying validation messages in different supported languages.

#### E. Add Condition

The **Add Condition** option allows users to configure additional validation conditions.

This provides flexibility when a field requires more than one validation rule.

### 2.9.4 Custom Logic

The Custom Logic tab provides an area for defining additional behaviour for a custom field through custom logic.
<img width="1127" height="620" alt="Screenshot 2026-12-17 080716" src="https://github.com/user-attachments/assets/e25969fb-9c03-400b-be1c-fcd4eb28349e" />

It is intended for cases where the standard field configuration, visibility rules, and validation options do not cover the required behaviour.

The exact input options and supported JavaScript implementation should be documented based on the Custom Logic tab in the application.

### 2.9.5 Saving Field Configuration

After configuring the required field properties and rules, users can select the **Save** option to save the field configuration.

The **Cancel** option allows users to exit the configuration page without proceeding with the save action.

