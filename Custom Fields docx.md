
# Base-tenant

# CUSTOM FIELDS – USER GUIDE 

**Document Version:** 1.0

**Module:** Custom Field

**Application:** Base-tenant

**Last Updated:** 14.12.2026

**Document Status:**

---

## Document Control

| Field | Details |
|---|---|
| Document Name | Custom Field User Guide & Manual |
| Module Name | Custom Field |
| Version | 1.0 |
| Created Date | 14.12.2026 |
| Last Updated |  |

---

## Table of Contents

---


## 1. Introduction

The Custom Field module in the Base-tenant SaaS application provides the flexibility to configure additional fields based on the business requirements of different organizations and application modules.

Within the same application, different modules may need to collect different types of information. For example, the Order module may require customer and delivery details, while a Project Management module may require project codes, project dates, and project manager information. Similarly, different organizations may have their own requirements for collecting and managing information.

The standard fields available in an application module may not always cover all these requirements. Custom Fields provide a flexible way to define and configure additional fields for supported modules without requiring every field to be individually hardcoded.

Users can configure field names, select appropriate field types, define mandatory settings, control field visibility, and configure selectable options where applicable.

The configured fields can be displayed dynamically in their respective supported modules. This allows different modules to maintain their own field configurations while using a reusable Custom Field framework within the same application.

This approach helps improve application flexibility, reusability, and adaptability to changing business requirements.

### 1.1 Purpose

The purpose of the Custom Field module is to provide a flexible and reusable way to configure additional fields based on the requirements of different organizations and application modules within the Base-tenant SaaS application.

This module help users to:

- **Support Different Module Requirements:** Configure different sets of additional fields for modules such as Orders and other supported application modules.
- **Collect Business-Specific Information:** Add fields that are not available in the standard application forms.
- **Configure Field Properties:** Define field names, field types, mandatory settings, visibility, and selectable options where applicable.
- **Reduce Individual Field Development:** Configure additional fields without requiring a separate development process for every field.
- **Display Fields Dynamically:** Make configured fields available in the relevant supported module forms.
- **Improve Reusability:** Use the Custom Field framework across supported modules while maintaining separate field configurations for each module.

Overall, the purpose of this module is to make the application more adaptable to changing business requirements by allowing additional fields to be configured and displayed dynamically.

### 1.2 Intended Audience

This document is intended for users who are responsible for configuring, managing, or using custom fields in the Base-tenant application.

### 1.3 Scope

This document covers the available functionalities and user workflows of the Custom Field module.

The scope includes:

- Accessing the Custom Field module.
- Understanding the Custom Field interface.
- Creating and configuring additional fields.
- Selecting supported field types.
- Configuring field properties.
- Setting required and visibility options.
- Configuring dropdown options where applicable.
- Understanding field validation.
- Viewing configured fields in supported application modules.
- Managing and using custom fields.
- Troubleshooting common issues.


## 2. Module Overview

### 2.1 Introduction to the Custom Field Framework

The Custom Field framework in the Base-tenant application provides a configurable approach to defining and displaying additional fields within supported application modules.

In a traditional form-based application, each field is generally defined individually within the application's user interface. If an organization requires a new field, changes to the field properties, or modifications to the form arrangement, development changes may be necessary.

The Custom Field framework reduces this dependency by separating field configuration from the individual form implementation.

Instead of manually defining every additional field within a module's form, the application uses configuration information to determine:

- What fields should be displayed.
- What label should be displayed for each field.
- What type of input component should be used.
- Whether the field is mandatory.
- Whether the field should be visible.
- What options should be available for selection.
- How the fields should be arranged within the form.
- How the entered values should be maintained.

These configurations are used by the application to generate the required fields dynamically in supported modules.

This approach allows authorized users to modify field definitions and available configuration properties through the Custom Field interface without individually hardcoding every additional field in the module.


### 2.2 Purpose of the Framework

The primary purpose of the Custom Field framework is to provide a flexible and reusable mechanism for configuring and displaying fields across supported application modules.

In a SaaS application, different modules perform different business operations. Therefore, each module requires its own set of fields, input types, validation rules, and form layouts.

For example, an Order Management module may require order-related information, whereas a Project Management module may require project details, timelines, budgets, and resource information.

When a new module or business functionality is introduced into an existing application, its form may require additional fields and different input components.

Traditionally, developers may need to define each field, its properties, input component, validation, and placement individually within the module's code.

The Custom Field framework provides a configuration-driven approach to reduce this dependency.

Instead of individually hardcoding every field and its display structure, the application can use field configurations to determine:

- Which fields belong to a particular module.
- What field labels should be displayed.
- Which input component should be used.
- What properties should be applied to each field.
- Whether a field is mandatory or optional.
- Whether a field should be visible.
- What selectable options should be available.
- How fields should be arranged within the form.
- How entered values should be captured and updated.

A reusable dynamic rendering mechanism can then interpret the available configuration and display the appropriate fields and supported input components.

This approach makes the framework useful not only when different organizations have different requirements, but also when different modules within the same application require different field structures.

**Example – Different Module Requirements**

Consider a SaaS application containing the following modules:

**1. Order Module**

Required fields:
- Customer type
- Account Name
- Account ID
- Title
- First name
- Last name
- Email ID
- Phone Number
- Telephone Number
- Lead ID
- Order Status
- Number of Sites
- Order due date
- Category
- Description
- Notes
- Attachment
- Order type
- Owner

**2. Oppertunities Module**

Required fields:
- Customer type
- Oppertunity name
- Account Name
- Number of Sites
- Lead ID
- Oppertunity type
- Contract type
- Status
- Account ID
- Description
- Estimated value
- Close date
- Owner

**3. Accounts Module**

Required fields:
- Customer type
- Account name
- Status
- Account Owner
- Description
- Number of sites
- Title
- First name
- Last name
- Type
- Email
- Telephone number
- Cell number

**4. Lead Module**

Required fields:
- Customer type
- Account name
- Status
- Lead type
- Lead Source
- Description
- Number of sites
- Lead owner
- choose contact
- Title
- First name
- Last name
- Type
- Email
- Telephone number
- Cell number


Each module has a different set of business requirements and therefore needs different field definitions and input components.

Using a configuration-driven approach, the framework can identify the relevant field configuration for the module and generate the corresponding form elements.

For example:
- A date field can be displayed using a date input component.
- A dropdown field can be displayed using a selection component.
- A number field can be displayed using a numerical input.
- A checkbox field can be displayed using a checkbox component.
- A text area can be displayed for longer descriptions.

The same reusable rendering mechanism can support these different forms, provided that the required field types and module integrations are supported.

**Expected Outcome**

The framework reduces the need to individually hardcode every additional field and its display structure. It provides a reusable approach for configuring and rendering different field structures across supported modules.

### 2.3 Framework Flexibility and Reusability

The Custom Field framework is designed around the separation of field configuration and field rendering.

This means that the field definition is maintained separately from the component responsible for displaying the field.

When a module requires a particular form structure, the application can provide the relevant configuration to the reusable dynamic field component.

The component interprets the configuration and displays the appropriate input elements.

This provides three important capabilities:

**1. Module-Specific Configuration**

Different modules can use different field definitions according to their business requirements.

**2. Reusable Rendering Components**

A common dynamic rendering component can display multiple supported field types without requiring a separate rendering implementation for every configured field.

**3. Extensibility**

When additional modules or business requirements are introduced, the configuration-driven approach can reduce repeated development work, provided that the new module is integrated with the framework and its required field types and behaviours are supported.

### 2.3 Core Concepts of the Custom Field Framework

The Custom Field framework works with several important concepts.

#### 2.3.1 Field Configuration

Field configuration defines the information required to create and display an additional field.


### 2.3 Field Configuration

The Field Configuration page is available under **Settings → Fields**. It allows administrators to create and manage the structure of different application modules by configuring tabs, sections, and individual fields.

The configuration is organized into three levels:

- **Tabs:** Divide the module form into different categories of information.
- **Sections:** Group related fields within a tab.
- **Fields:** Represent individual input elements used to collect information.

For example, the Order module contains tabs such as Order Information, Site Details, Product Details, and Billing Details. Each tab can contain multiple sections, and each section can contain multiple fields.

#### 2.3.1 Tab Configuration

Tabs are used to divide the information in a module into separate categories.

For example, the module configuration can contain the following tabs:

**General Information**

Contains general information and contact-related sections.

**Site Info**

Contains site-related fields such as:

| Field Name | Input Type | Purpose |
|---|---|---|
| Site Name | Lookup | Allows users to select or identify a site. |
| Site Address | Site Address | Captures the address information associated with the site. |
| Description | Textarea | Allows users to enter additional information about the site. |
| Trigger Remap | Header | Represents a configured header or section-level element related to remapping. |

**Product Details**

Contains product-related information.

| Field Name | Input Type | Purpose |
|---|---|---|
| Products | Pricing Table | Displays or manages product and pricing information. |

The tabs help organize information so that users can enter and manage related details in the appropriate area of the module.

#### 2.3.2 Section Configuration

Sections are containers used to group related fields within a tab.

For example, the General Information tab can contain the following sections:

- Customer Type
- General Info
- Contact Details

Administrators can create new sections or edit existing sections using the available section configuration options.

When an administrator selects the Edit Section option, the Edit Section interface provides two tabs:

1. Configuration
2. Custom Logic

##### A. Configuration Tab

The Configuration tab controls the layout, column names, and display behaviour of the selected section.

The following details are based on the existing General Info section configuration.

| Field / Property | Configured Value | Purpose |
|---|---|---|
| Select Section Layout | Two Column | Determines how the fields are arranged within the section. |
| Column Name 1 - English | General Info | Defines the English name of the first column or section heading. |
| Column Name 1 - French | Informations générales | Defines the French translation of the column name. |
| Column Name 1 - Spanish | Empty | Defines the Spanish translation of the column name. This is currently marked as required. |
| Data Layout | Single Section | Determines how the section's data is organized. |
| Show as Expandable Section | Unchecked | Controls whether the section can be expanded or collapsed. |
| Use Single Header for Both Columns | Checked | Uses one common header for both columns instead of separate headers. |

**Explanation of Section Configuration Properties**

- **Select Section Layout:** Determines the number and arrangement of columns used to display fields. For example, Two Column arranges fields into two columns.
- **Column Name:** Defines the heading displayed for a column. Separate language values allow the heading to be displayed in supported languages.
- **Data Layout:** Determines how the section's data is structured within the configured layout.
- **Show as Expandable Section:** When enabled, allows users to expand or collapse the section to show or hide its contents.
- **Use Single Header for Both Columns:** When enabled, both columns share a common section header.

##### B. Custom Logic Tab

The Custom Logic tab provides a code editor for configuring additional logic associated with the selected section.

Administrators can use this area to define custom data-handling or mapping behaviour for the section.

The exact behaviour depends on the JavaScript logic configured in the editor.

#### 2.3.3 Field Configuration

Fields are individual input elements placed inside sections. They allow users to enter, select, or view information in the application form.

Administrators can add new fields or edit existing fields within a section.

For example, the Customer Type section contains a Customer Type field with the Radio Select input type.

When an administrator selects the Edit Field option, the Edit Field interface provides four tabs:

1. Configuration
2. Visibility Rule
3. Field Validation
4. Custom Logic

Each tab controls a different aspect of the selected field.

##### A. Configuration Tab

The Configuration tab defines the basic properties and input behaviour of an individual field.

The available properties include:

| Field / Property | Purpose |
|---|---|
| Field Name | Defines the internal name used to identify the field in the application. |
| Source - Landing Table (All) | Defines the field's source mapping for the general landing-table context. |
| Source - Landing Table (Organization) | Defines the field's source mapping for organization records. |
| Source - Landing Table (Individual) | Defines the field's source mapping for individual records. |
| Label Name - English | Defines the field label displayed in English. |
| Label Name - French | Defines the field label displayed in French. |
| Description | Provides additional information about the field. |
| Input Type | Determines which input component is used to display and collect the field value. |
| Select Label Position | Determines the position of the label in relation to the input options. |
| Mandatory | Determines whether users must provide a value before proceeding. |
| Hide Field | Controls whether the field is displayed in the form. |
| Hide Field in Create Mode | Controls whether the field is hidden specifically in Create mode. |
| Read Only | Determines whether users can modify the field value. |
| Tooltip Description | Provides additional explanatory information through a tooltip. |
| Input Value Preference | Determines how the field values are provided. |
| Values | Displays or defines the values associated with the selected input preference. |
| Enable Sort | Controls whether sorting is enabled for the configured values. |

**Input Value Preference**

The Input Value Preference determines how the field's values are supplied.

The available options include:

- **Enter Manually:** Allows values to be entered manually.
- **Choose from Picklist:** Allows users to select from predefined values.
- **Dynamic:** Uses dynamically supplied values based on the field configuration.

##### B. Visibility Rule Tab

The Visibility Rule tab allows administrators to define conditions that determine when a field should be displayed.

It includes the following configuration options:

- **Visibility Rule Toggle:** Enables or disables the visibility rule.
- **Field Name:** Identifies the field for which the rule is configured.
- **Input Type:** Displays the configured field input type.
- **Condition Logic:** Determines whether all or any of the configured conditions must match.
- **Condition Field:** Selects the field used to evaluate the condition.
- **Value:** Specifies the value against which the condition is evaluated.
- **Add Condition:** Allows additional conditions to be included.
- **Action:** Defines what happens when the configured conditions are satisfied, such as Show Field.

##### C. Field Validation Tab

The Field Validation tab allows administrators to configure conditions that determine whether the entered or selected field value is valid.

It includes the following options:

- **Field Validation Toggle:** Enables or disables field validation.
- **Field Name:** Identifies the field being validated.
- **Input Type:** Displays the field's input type.
- **Condition:** Defines the validation condition, such as Is Empty or Is Selected.
- **Value:** Specifies the value used in the validation condition, where applicable.
- **Add Condition:** Allows additional validation conditions to be configured.
- **Validation Message - English:** Defines the error message displayed in English when validation fails.
- **Validation Message - French:** Defines the corresponding error message in French.

##### D. Custom Logic Tab

The Custom Logic tab allows administrators to configure additional JavaScript-based logic for an individual field.

It contains:

- **Data Mapping Toggle:** Enables or disables the data mapping functionality.
- **Script / Code Editor:** Provides an editor to enter the JavaScript logic used for field-related data handling and mapping.

The configured logic can be used to transform, map, or synchronize field values with the relevant data structure, depending on the implementation.

#### 2.3.4 Difference Between Section Configuration and Field Configuration

Section Configuration and Field Configuration serve different purposes.

| Section Configuration | Field Configuration |
|---|---|
| Controls a group of related fields. | Controls an individual field. |
| Defines the section layout and column arrangement. | Defines the field name, input type, labels, and properties. |
| Provides Configuration and Custom Logic tabs. | Provides Configuration, Visibility Rule, Field Validation, and Custom Logic tabs. |
| Controls how fields are organized and displayed as a section. | Controls how an individual field behaves within the section. |

**Overall**, Section Configuration determines how related fields are grouped and arranged, while Field Configuration determines how each individual field is defined, displayed, validated, and processed.

### 2.4 How the Custom Field Framework Works

The Custom Field framework follows a configuration-driven process.

The overall process can be understood through the following stages:

**Stage 1 – Field Definition**

An authorized user defines the required additional field through the Custom Field interface.

The user provides the field name and selects the appropriate field type.

For example:

- Field Name: Contract Number
- Field Type: Input

**Stage 2 – Field Property Configuration**

The user configures the available properties of the field.

For example:

- Required: Enabled
- Visibility: Enabled

If the selected field type supports additional settings, such as dropdown options, those settings can also be configured.

**Stage 3 – Configuration Storage**

The configured field definitions are maintained as configuration information that can be retrieved by the supported application module.

The field configuration describes the structure and behaviour of the field. It is different from the actual value entered by the user.

**Stage 4 – Schema Loading**

When a supported module loads its form, the application retrieves the relevant field schema.

The schema contains the definitions and properties required to generate the fields.

**Stage 5 – Initial Data Preparation**

The application prepares the data structure corresponding to the configured fields.

This provides an initial value for each field according to its type and applicable configuration.

For example:

- Number fields can be initialized with a numerical default.
- Checkbox fields can be initialized with a Boolean value.
- Text-based fields can be initialized with an empty value.

**Stage 6 – Dynamic Form Rendering**

The application passes the field configuration and corresponding data to the reusable dynamic field component.

The component examines the configuration and displays the appropriate input components.

**Stage 7 – User Data Entry**

The user enters information or selects values in the dynamically generated fields.

The component updates the corresponding data properties and communicates the updated information to its parent form.

**Stage 8 – Validation and Form Submission**

The configured field properties and applicable validation rules are used during form processing.

For example, a required field must contain an acceptable value before the relevant operation can be completed.

The final form data is then handled by the supported module's normal submission process.

### 2.5 Configuration-Driven Architecture

The Custom Field framework uses a configuration-driven approach.

In this approach, the field definition and the field value are maintained separately.

**A. Configuration Structure (Schema)**

The schema describes the fields that should be displayed and their properties.

For example:

| Field Property | Value |
|---|---|
| Field Key | contractNumber |
| Field Name | Contract Number |
| Display Type | input |
| Required | true |
| Show | true |
| Visibility | true |

The schema tells the application what the field is and how it should be displayed.

**B. Data Structure (Field Values)**

The data structure maintains the actual values entered by the user.

For example:

| Field Key | Entered Value |
|---|---|
| contractNumber | CN-2026-001 |

The data structure tells the application what value belongs to the configured field.

**C. Relationship Between Schema and Data**

The schema and data work together to generate the form.

- The schema defines the field.
- The data structure stores its value.
- The dynamic component displays the field.
- User interactions update the corresponding data.

Keeping these responsibilities separate allows the application to reuse the same rendering component for different field configurations.

### 2.6 Dynamic Field Rendering

Dynamic field rendering is one of the central capabilities of the Custom Field framework.

The application does not need a separate manually written form element for every configured additional field.

Instead, a reusable component called `dynamicFieldsComponent.vue` receives the field schema and data as inputs.

The component examines the supplied configuration and determines which fields should be displayed.

For example:

- If the display type is `input`, the component displays a text input.
- If the display type is `dropdown`, the component displays a selection component.
- If the display type is `date`, the component displays a date input.
- If the display type is `textarea`, the component displays a text area.

The component also considers the field's visibility configuration before rendering it.

This makes it possible to reuse the same component across supported forms with different field definitions.

### 2.7 Example – Custom Field in the Order Module

Consider an organization that requires a Contract Number when creating a new order.

The administrator configures the following field:

| Configuration | Value |
|---|---|
| Field Name | Contract Number |
| Field Type | Input |
| Required | Yes |
| Visibility | Enabled |

**Expected Behaviour:**

1. The administrator saves the Contract Number field configuration.
2. The Order module loads the relevant field configuration.
3. The application prepares the corresponding field data.
4. The dynamic field component identifies the configured input field.
5. The Contract Number field is displayed in the supported Order form.
6. The user enters the contract number.
7. The entered value is updated in the Order form data.
8. The configured validation rules are applied during form processing.

For example, when the user enters `CN-2026-001`, the value is associated with the Contract Number field in the Order data.

This demonstrates how a field configured through the Custom Field interface becomes part of a supported application form.

### 2.8 Key Features of the Framework

**1. Dynamic Field Configuration**

Allows authorized users to define additional fields according to business requirements through the available configuration interface.

**2. Multiple Field Types**

Supports different input types to collect text, numerical, date, selection, and other supported information.

**3. Configurable Field Properties**

Allows field properties such as field name, display type, required status, and visibility to determine the behaviour of the field.

**4. Dropdown Option Management**

Allows selectable values to be configured for applicable selection fields.

**5. Dynamic Form Rendering**

Uses the field configuration to generate the appropriate input components in supported application forms.

**6. Reusable Field Component**

Uses a common dynamic field component to render different configured fields instead of requiring a separate manually written component for every additional field.

**7. Data Binding and Updates**

Maintains the relationship between the displayed fields and their corresponding data properties. When a user enters or changes a value, the updated information is communicated to the parent form.

**8. Field Validation**

Applies required-field and other configured validation rules to help maintain the correctness and completeness of entered information.

**9. Configurable Form Layout**

Uses the available section and layout configuration to organize fields within the form.

### 2.9 Benefits of the Custom Field Framework

The Custom Field framework provides several operational and application-level benefits.

**Reduced Development Dependency**

Routine changes to additional field definitions and properties can be handled through the configuration interface instead of requiring individual hardcoded form changes.

**Business Flexibility**

Organizations can configure additional information according to their operational requirements.

**Reusable Architecture**

The same dynamic field-rendering component can be reused across supported application forms.

**Consistent Data Handling**

Separating field definitions from field values provides a consistent approach to displaying and maintaining configured field data.

**Improved Maintainability**

Changes to supported field configurations can be managed through the available configuration mechanism.

**Adaptability**

The application can accommodate changing business information requirements through configurable fields and layouts.

