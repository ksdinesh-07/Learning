# Base-tenant

# Custom fields – user guide

**Application:** Base-tenant  
**Module:** Custom Fields  
**Last Updated:** 14.12.2026  
**Document Version:** 1.0  
**Document Status:** Draft

---

## Document control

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

## Table of contents

1. Introduction
   - 1.1 Purpose
   - 1.2 Intended audience
   - 1.3 Scope
2. Custom fields framework overview
   - 2.1 Introduction to the custom fields framework
   - 2.2 Purpose of the framework
   - 2.3 Understanding module-specific fields requirements

---

# 1. Introduction

The Custom Fields module in the Halleyx BSS SaaS platform provides the flexibility to configure additional fields based on the business requirements of different organizations and application modules.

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

## 1.2 Intended audience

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

# 2. Custom fields framework overview

## 2.1 Introduction to the custom fields framework

### What is a framework?

A framework in software development is a structured foundation that provides reusable components, predefined rules, and common functionality for building and managing application features.

It helps developers implement functionalities consistently without developing every component from scratch.

### What is the Custom fields framework?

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

## 2.2 Purpose of the framework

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

## 2.3 Understanding module-specific field requirements

### What is a module?

A module is a separate functional section of an application designed to manage a specific business operation.

Each module provides its own functionalities and forms for collecting, organizing, and managing information related to that operation.

For example, a SaaS application may contain the following modules:

- **Order Management:** Handles customer orders and related order information.
- **Opportunity Management:** Manages potential business deals and tracks their progress.
- **Accounts Management:** Maintains customer or organization information.
- **Lead Management:** Manages potential customers and their related information.

### Why do different modules require different fields?

Although these modules belong to the same application, they do not collect the same information.

For example, the Order module requires information related to customer orders, whereas the Opportunity module requires information related to potential business deals.

Each module already contains its standard fields. However, organizations may require additional information that is not available in the existing forms.

These additional requirements can be accommodated through the Custom Field framework.

### Example – different field requirements across modules

Consider a SaaS application containing the following four modules. Each module requires additional fields based on its business operations.

#### 1. Order management module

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

#### 2. Opportunity management module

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

#### 3. Accounts management module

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

#### 4. Lead management module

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

### Understanding the example

The examples demonstrate that each module requires its own set of additional fields according to its business purpose.

For instance, the Order module requires order-related information, while the Opportunity module requires information about potential business deals.

Therefore, the Custom Field framework allows authorized users to configure additional fields separately for each supported module rather than maintaining the same field configuration across all modules.

The configured fields can then be organized and displayed within their respective module forms using the framework's reusable rendering mechanism.

The following sections explain how to access the Custom Field interface and how the configured fields are organized and managed.

## 2.4 Accessing the custom field module

The Custom Fields module can be accessed through the Settings area of the Base-tenant application. Users can select the required business module and configure additional fields according to their requirements.

### Navigation steps

Follow the steps below to access the Custom Fields configuration page:

1. **Log in to Base-tenant:** Open the application and log in using your registered credentials.<img width="1127" height="624" alt="Screenshot 2026-12-16 233055" src="https://github.com/user-attachments/assets/0d61e0e8-b788-4eef-8473-39bc6fbc7bc8" />

2. **Navigate to Settings:** From the application interface, open the Settings section.<img width="1124" height="622" alt="settings jpg" src="https://github.com/user-attachments/assets/53e1cc1b-f432-486b-922c-cd2d81bb79e6" />

3. **Select Fields:** Under Settings, select the **Fields** option to access the field configuration area.<img width="1124" height="618" alt="Screenshot 2026-12-16 231703" src="https://github.com/user-attachments/assets/a9bdb4c4-a962-4568-a338-1e8d1d3f95dd" />

4. **Select the Required Module:** Choose the business module for which you want to configure custom fields, such as Order Management, Opportunity, Accounts Management, or Lead Management.<img width="1124" height="625" alt="Screenshot 2026-12-16 232550" src="https://github.com/user-attachments/assets/72e05761-c5e1-4ef5-b220-12d4b5ff6b05" />

5. **Open the Configuration Page:**<img width="1127" height="625" alt="Screenshot 2026-12-16 232906" src="https://github.com/user-attachments/assets/bdc39eec-932a-4f2c-a79a-cbe250d2cfff" />

 After selecting a module, the application displays its Custom Fields configuration page.

## 2.5 Understanding the custom field configuration page

After selecting a business module, the application displays its Custom Fields configuration page. This page provides the interface for organizing and managing additional fields within the selected module.

The page contains different configuration elements that help users arrange fields, group related information, and control how fields are presented in the module.

The following elements are available on the configuration page.
<img width="1327" height="736" alt="Gemini_Generated_Image_81a7d3f82cb50943" src="https://github.com/user-attachments/assets/60630a46-afc7-493d-a015-bf795aa4048b" />


### 2.5.1 Module name and page title

The top section displays the name of the selected business module along with the **Custom Fields** page title.

**Purpose:**
- Identifies the module currently being configured.
- Helps users understand which module's custom fields they are managing.

### 2.5.2 Add segment

The **Add Segment** option allows users to create separate segments within the Custom Fields configuration.

**Purpose:**
- Provides a way to organize field configurations into separate segments.
- Helps structure the configuration when different segments are required.

### 2.5.3 Show fields on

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

### 2.5.6 Table configuration

The **Table Configuration** option provides access to settings related to how information is displayed in the module's table or landing page.

**Purpose:**
- Allows users to manage the presentation of configured information in the table view.
- Helps control how relevant field information is displayed in the module's records list.

### 2.5.7 Add section

The **Add Section** option allows users to create sections within the currently selected tab.

Each section can contain a group of related fields.

For example, in the Opportunity module, sections such as **Customer Type** and **General Info** are used to organize related information.

**Purpose:**
- Groups related fields together.
- Improves the organization of the module form.
- Makes information easier for users to identify and enter.

### 2.5.8 Add field

The **Add Field** option allows users to create additional fields within a section.

For example, the Opportunity module may contain fields such as Opportunity Name, Account Name, First Name, Estimated Value, and Close Date.

**Purpose:**
- Allows users to add additional information fields to the module.
- Supports different field types based on the information being collected.
- Helps customize the module form according to business requirements.

## 2.6 Understanding the field organization structure

The Custom Fields configuration page organizes additional fields using a hierarchical structure consisting of **Tabs, Sections, and Fields**.

This structure helps users arrange information logically within a business module. Instead of displaying all fields in a single form, related information can be grouped into categories and sections.

### 2.6.1 Understanding tabs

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

### 2.6.2 Understanding sections

A **Section** is a group of related fields within a tab. It helps organize fields based on their purpose or the type of information they collect.

For example, under the General Information tab of the Opportunity module, sections such as **Customer Type** and **General Info** can be used to group related fields.

**Purpose of Sections:**
- Group related fields together.
- Organize information within a tab.
- Improve the readability and structure of the form.

### 2.6.3 Understanding fields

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

### 2.6.4 Relationship between tabs, sections, and fields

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

## 2.7 Managing tabs

Tabs are used to divide a module form into different categories of information. They help users organize related information separately and make the form easier to navigate.

In the Custom Fields configuration page, users can work with tabs to organize the information required for a particular business module.

### 2.7.1 Purpose of managing tabs

Managing tabs helps users:

- Organize information into meaningful categories.
- Separate different types of information within a module.
- Improve the navigation and readability of module forms.
- Maintain a structured layout for custom fields.

### 2.7.2 Adding a tab

Users can add a tab when a module requires a new category of information.

For example, in the Opportunity module, a separate tab can be used to organize information related to site details or product details.

When adding a tab, users should choose a meaningful name that clearly represents the information that will be organized under it.

### 2.7.3 Organizing information within a tab

After creating a tab, users can organize its information by adding sections and placing related fields inside those sections.

For example:

- **Tab:** General Information
- **Section:** General Info
- **Fields:** Opportunity Name, Account Name, First Name

This structure helps users locate related information easily.

### 2.7.4 Managing existing tabs

Users may need to maintain existing tabs when the information requirements of a module change.

Depending on the options available in the application, tab management may include editing tab details, changing the organization of tabs, or removing tabs that are no longer required.

Before modifying or removing an existing tab, users should check whether it contains sections or fields that are still required.

## 2.8 Managing sections

Sections are used to group related fields within a tab. They help organize information into smaller, meaningful groups, making module forms easier to understand and navigate.

For example, in the Opportunity module, the **General Information** tab may contain sections such as **Customer Type** and **General Info**. Each section can contain fields related to a particular category of information.

### 2.8.1 Purpose of managing sections

Managing sections helps users:

- Group related fields based on their purpose.
- Organize information within a tab.
- Improve the readability of module forms.
- Separate different categories of information.
- Make it easier to locate and maintain fields.

### 2.8.2 Adding a section

Users can create a new section within a selected tab using the **Add Section** option available on the Custom Fields configuration page.

When users select Add Section, the application opens the Add Section page. This page contains two tabs:

1. Configuration
2. Custom Logic

Each tab provides different options for defining the section's layout and behaviour.
<img width="1125" height="625" alt="Screenshot 2026-12-17 073624" src="https://github.com/user-attachments/assets/7cbd4698-0658-4085-b948-205b2029c6e1" />

#### A. configuration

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

#### B. custom logic

The Custom Logic tab provides an input area where users can write custom JavaScript logic for the section.

The input area supports Vanilla JavaScript, allowing users to define additional behaviour based on their requirements.

**Purpose:**
- Allows users to implement custom section-level logic.
- Supports JavaScript-based behaviour.
- Provides flexibility to extend the section's functionality beyond the standard configuration options.

Users should ensure that the JavaScript logic follows the application's supported implementation requirements.

### 2.8.3 Managing existing sections

Users may need to modify existing sections when the information requirements of a module change.

The Custom Fields configuration page provides section-level controls, such as editing and deleting sections.

- **Edit Section:** Used to modify the details of an existing section.
- **Delete Section:** Used to remove a section that is no longer required.

Before deleting a section, users should review the fields associated with it to avoid removing information that is still needed.

Managing sections helps users organize related fields within each tab. The Add Section page provides configuration options to control the section layout, multilingual column names, data arrangement, and expandable behaviour. It also provides a Custom Logic area for implementing additional behaviour using Vanilla JavaScript.

A well-organized section structure improves the presentation of information and makes module forms easier to use and maintain.

## 2.9 Adding and configuring custom fields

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

#### A. field name

Defines the unique name used to identify the field within the application.
<img width="1127" height="625" alt="Screenshot 2026-12-17 080303" src="https://github.com/user-attachments/assets/09d31835-f522-47b3-981c-6c3175d0b16d" />

For example, `customerType` can be used as the field name for a Customer Type field.

#### B. source – landing table

The source settings define the field's source path for different landing table views.

The available fields are:

- **Source – Landing Table (All):** Defines the source path for the All view.
- **Source – Landing Table (Organization):** Defines the source path for the Organization view.
- **Source – Landing Table (Individual):** Defines the source path for the Individual view.

For example, the source path may be `.type.customerType`.

#### C. label name

Defines the display name shown to users when they view the field.

The configuration supports language-specific labels:

- **Label Name – English:** Defines the field label in English.
- **Label Name – French:** Defines the field label in French.

The available language fields allow the application to display field labels in supported languages.

#### D. description

Allows users to enter a description explaining the purpose of the field.

The description can help users understand what information should be entered or selected.

#### E. input type

Determines the type of input control used to display the field in the module form.

For example, the screenshot shows **Radio Select** as the selected input type.

The available input types determine how users interact with the field, such as entering text, selecting an option, or choosing a date.

#### F. select label position

Determines the position in which the field's option labels are displayed.

For example, the screenshot shows **Horizontal** as the selected label position.

#### G. additional field settings

The Configuration tab also provides checkboxes to control specific field properties.

| Option | Description |
|---|---|
| Mandatory | Marks the field as required. |
| Hide Field | Controls whether the field is hidden in the form. |
| Hide Field in Create mode | Hides the field specifically in the Create view. |
| Read Only | Displays the field without allowing users to edit its value. |
| Tooltip Description | Provides additional explanatory information through a tooltip. |

#### H. input value preference

This setting determines how the input options or values for a field are provided.

The available options are:

- **Enter Manually:** Allows users to provide the input values manually.
- **Choose from Picklist:** Allows users to select values from a configured picklist.
- **Dynamic:** Allows input values to be provided dynamically.

#### I. values

The Values area allows users to add the options that should be available for selection in the field.

For example, a Customer Type field may contain options representing different customer categories.

#### J. enable sort

This checkbox enables sorting for the configured field values.

### 2.9.2 Visibility rule

The Visibility Rule tab allows users to define conditions that control when a custom field should be displayed.

A visibility rule can be enabled or disabled using the toggle provided on the page.

The page displays the field name and input type for reference while configuring the rule.
<img width="1124" height="626" alt="Screenshot 2026-12-17 080426" src="https://github.com/user-attachments/assets/ac5e021e-52ae-4e74-beb8-130663befc57" />

#### A. enable visibility rule

The toggle controls whether the visibility rule is active.

When enabled, the configured conditions determine the field's visibility.

#### B. condition matching

The **When** option determines how multiple conditions are evaluated.

The available matching options shown in the interface include:

- **All:** Requires all configured conditions to match.
- **Any:** Allows the rule to match when at least one configured condition matches.

#### C. rule configuration

Each rule allows users to select a field and define a condition for evaluating its value.

For example, the screenshot shows:

- Field: Contact type
- Condition: Is empty

This means the rule checks whether the selected Contact type field has an empty value.

#### D. add condition

The **Add Condition** option allows users to add additional conditions to the visibility rule.

Multiple conditions can be combined using the selected All or Any matching option.

#### E. action

The final dropdown determines the action to perform when the configured conditions are satisfied.

The screenshot shows **Show field** as the selected action.

This allows users to control whether the custom field is displayed based on the configured conditions.

### 2.9.3 Field validation

The Field Validation tab allows users to define conditions for validating the value entered or selected in a custom field.

These rules help ensure that the information provided by users meets the configured requirements.

A toggle is available to enable or disable field validation.
<img width="1125" height="626" alt="Screenshot 2026-12-17 080545" src="https://github.com/user-attachments/assets/970d8279-96dc-42f0-a1bb-dc38012e1d4a" />

#### A. enable field validation

The toggle controls whether the configured validation rules are active.

When enabled, the application evaluates the configured validation conditions.

#### B. rule configuration

Users can select a condition to determine when validation should be applied.

For example, the screenshot shows **Is empty** as the selected condition.

This condition checks whether the field has been left without a value.

#### C. validation message – english

Allows users to enter the validation message displayed in English when the configured validation condition is met.

The screenshot indicates that this field is mandatory.

#### D. validation message – french

Allows users to provide the corresponding validation message in French.

This supports displaying validation messages in different supported languages.

#### E. add condition

The **Add Condition** option allows users to configure additional validation conditions.

This provides flexibility when a field requires more than one validation rule.

### 2.9.4 Custom logic

The Custom Logic tab provides an area for defining additional behaviour for a custom field through custom logic.
<img width="1127" height="620" alt="Screenshot 2026-12-17 080716" src="https://github.com/user-attachments/assets/e25969fb-9c03-400b-be1c-fcd4eb28349e" />

It is intended for cases where the standard field configuration, visibility rules, and validation options do not cover the required behaviour.

The exact input options and supported JavaScript implementation should be documented based on the Custom Logic tab in the application.

### 2.9.5 Saving field configuration

After configuring the required field properties and rules, users can select the **Save** option to save the field configuration.

The **Cancel** option allows users to exit the configuration page without proceeding with the save action.

## 2.10 Managing segments

Segments provide an additional way to organize the Custom Fields configuration within a selected business module.

The **Add Segment** option is available on the Custom Fields configuration page. Users can create segments by providing the required details, selecting a table type, and specifying the associated schema name.<img width="1127" height="628" alt="Screenshot 2026-12-17 081434" src="https://github.com/user-attachments/assets/2af540d7-9fa7-45df-aa28-1a76b1627612" />

### 2.10.1 Purpose of segments

Managing segments helps users organize the Custom Fields configuration according to the requirements of a business module.

Segments provide the following benefits:

- Organize configuration into separate segments.
- Identify different segments using meaningful names and icons.
- Control the display order of segments.
- Specify the table type for a segment.
- Associate a schema name with the segment.

### 2.10.2 Adding a segment

Users can create a new segment by selecting the **Add Segment** option available on the Custom Fields configuration page.

When users select this option, the application opens the **Add Segment** window. This window contains the following configuration fields.

#### A. segment name

The Segment Name field allows users to enter the name of the segment.

The name should clearly identify the purpose or category of the segment within the selected module.

**Example:** Customer Information.

#### B. icon name

The Icon Name field allows users to specify the icon associated with the segment.

The icon helps visually identify the segment within the application interface.

#### C. position

The Position field determines the order in which the segment is arranged within the module.

Users can specify a position to control where the segment appears in relation to other segments.

**Example:** Entering `2` assigns the segment the second position in the configured order.

#### D. table type

The Table Type option determines the table structure selected for the segment.

The available options are:

- **Single:** Selects a single-table type for the segment.
- **Multiple:** Selects a multiple-table type for the segment.

Users should choose the appropriate option based on the required data structure.

#### E. schema name

The Schema Name field allows users to enter the schema name associated with the segment.

It identifies the schema associated with the segment's data configuration.

Users should provide the appropriate schema name according to the application's configuration requirements.

#### F. add and cancel

After entering the required information, users can select one of the following actions:

- **Add:** Creates the segment using the provided configuration.
- **Cancel:** Closes the Add Segment window without adding the segment.

The close icon in the top-right corner can also be used to close the window.

### 2.10.3 Expected result

After successfully adding the segment, it becomes available within the Custom Fields configuration page.

The segment is arranged according to its configured position and associated settings.

### 2.10.4 Managing existing segments

Users may need to review or modify existing segments when the configuration requirements of a module change.

Before modifying or removing a segment, users should review its associated configuration to ensure that the changes do not affect information that is still required.

These settings help users organize and maintain the Custom Fields configuration according to the requirements of the selected business module.

## 2.11 Configuring table configuration

Table Configuration allows users to customize the fields displayed in the landing table of a selected business module.

It provides options to select the required table, choose the table data view, add or remove displayed fields, and control whether fields are available in the filter.

Users can access this configuration by selecting the **Table Configuration** option on the Custom Fields configuration page.

When users select this option, the application opens the Table Configuration panel.<img width="1127" height="624" alt="Screenshot 2026-12-17 081706" src="https://github.com/user-attachments/assets/2aedb573-358e-4f33-a444-9a71c4a294e8" />


### 2.11.1 Purpose of table configuration

Table Configuration helps users customize the presentation of records within a module's landing table.

It provides the following capabilities:

- Select the table view to configure.
- Choose the data view for the selected table.
- Select the fields to display in the table.
- Control which fields are available for filtering.
- Organize the fields displayed in the table.

### 2.11.2 Understanding the table configuration panel

The Table Configuration panel contains the following options.

#### A. choose table

The **Choose Table** dropdown allows users to select the landing table for which they want to configure the displayed fields.

For example, the screenshot shows **Landing table (All)** as the selected option.

This allows users to configure the fields displayed in the All records landing table.

#### B. table data view

The **Table Data View** dropdown allows users to select the data view associated with the selected table.

For example, the screenshot shows **Record view (Parent Order Level) table** as the selected option.

The selected data view determines the table structure for which the field configuration is being managed.

#### C. available fields

The **Available Fields** section displays the fields that can be added to the selected table.

Users can select the required fields from this section to include them in the table configuration.

Each available field is displayed with its field name and, where provided, its associated source path.

For example, the screenshot displays fields such as:

- Contact details
- Choose contact
- Title
- Contact type
- First name
- Last name
- Email ID
- Cell phone

This section helps users identify the fields that can be included in the landing table.

#### D. show in filter

The **Show in Filter** option allows users to control whether an available field is displayed as a filter option.

A toggle is provided for each applicable field.

When enabled, the corresponding field is configured to be available in the filter area.

This helps users filter records based on relevant field information.

#### E. table fields

The **Table Fields** section displays the fields selected for inclusion in the landing table.

These fields determine which information is displayed as columns in the table.

For example, the screenshot shows the following table fields:

- ID
- Opportunity name
- Account name
- Status
- Site Address

Each table field displays its associated source configuration.

The drag handle displayed beside each field allows users to change the field order within the table.

This helps users arrange the table columns according to their requirements.

### 2.11.3 Adding and organizing table fields

Users can configure the landing table by selecting the required fields from the Available Fields section.

The selected fields are included in the Table Fields section.

Users can organize the selected fields using the available ordering controls.

This allows users to determine which information should appear in the table and how the columns should be arranged.

### 2.11.4 Configuring filter fields

Users can enable the **Show in Filter** option for the fields that should be available for filtering.

This provides a way to make relevant field information available when users need to search or narrow down records in the module.

### 2.11.5 Saving table configuration

After completing the required table configuration, users can select one of the following actions:

- **Save:** Saves the configured table fields and filter settings.
- **Cancel:** Closes the Table Configuration panel without saving the current changes.

  ## 2.12 Publishing Custom Field Configuration

After completing the Custom Fields configuration, users can publish the changes to apply them to the selected business module.

The **Publish** option is available on the Custom Fields configuration page. It is used to make the configured changes available according to the application's publishing workflow.<img width="1124" height="623" alt="Screenshot 2026-12-17 082159" src="https://github.com/user-attachments/assets/f723907c-8604-4848-aa63-95d6c7349c92" />

### 2.12.1 Purpose of publishing

Publishing is the step used to apply the completed Custom Fields configuration.

It helps make the configured changes available for use in the selected business module.

### 2.12.2 Before publishing

Before publishing, users should review the complete configuration to ensure that all required settings have been provided.

The following items should be checked:

- **Segments:** Verify the segment names, icons, positions, table types, and schema names.
- **Tabs:** Ensure that the required tabs are configured.
- **Sections:** Check that sections are organized under the appropriate tabs.
- **Fields:** Verify field names, labels, input types, and other field properties.
- **Visibility Rules:** Review the conditions controlling field visibility.
- **Field Validation:** Verify the configured validation conditions and messages.
- **Custom Logic:** Review any custom logic added to sections or fields.
- **Table Configuration:** Confirm that the required table fields and filter options are configured correctly.

### 2.12.3 Publishing the configuration

Follow the steps below to publish the Custom Fields configuration:

1. Open the Custom Fields configuration page for the required module.
2. Review the configured segments, tabs, sections, and fields.
3. Verify the Table Configuration settings.
4. Ensure that the required changes have been completed.
5. Select the **Publish** option.
6. Follow any confirmation or additional steps displayed by the application.

## 2.13 Viewing and using custom fields in the selected module

After publishing the Custom Fields configuration, users can access the configured fields through the supported views of the selected business module.

The custom fields are displayed according to their configuration settings, including field type, mandatory status, visibility rules, and other properties.

For example, when custom fields are configured for the Opportunity module, users can access them while creating or editing an opportunity record.

### 2.13.1 Viewing custom fields in the create view

The Create view allows users to enter information when creating a new record.

When users open the Create page of the selected module, the configured custom fields are displayed in their respective tabs and sections, according to the configuration.

Users can interact with the fields based on their input types.

For example:
- Text fields allow users to enter text.
- Radio Select fields allow users to select an available option.
- Multi Line Text fields allow users to enter longer descriptions.
- Mandatory fields require users to provide a value.

The fields may also follow configured visibility rules and other field properties.

### 2.13.2 Viewing custom fields in the edit view

The Edit view allows users to update information associated with an existing record.

When users open an existing record for editing, the configured custom fields are displayed according to their settings.

Users can update the field values where editing is permitted.

Fields configured as **Read Only** cannot be modified by users through the form.

### 2.13.3 Understanding field behaviour

The behaviour of each custom field depends on its configuration.

| Configuration | Behaviour in the Module |
|---|---|
| Mandatory | Requires the user to provide a value. |
| Hide Field | Controls whether the field is displayed. |
| Hide Field in Create Mode | Hides the field in the Create view. |
| Read Only | Prevents users from editing the field value. |
| Visibility Rule | Controls field visibility based on configured conditions. |
| Field Validation | Checks field values against configured validation conditions. |
| Tooltip Description | Provides additional information about the field. |

### 2.13.4 Viewing custom fields in the landing table

Custom fields configured through Table Configuration can also be displayed in the selected module's landing table.

The displayed columns depend on the fields selected in the Table Fields section.

Users can view the configured information in the corresponding table view.

Fields enabled through **Show in Filter** can also be made available for filtering records.

### 2.13.5 Example: opportunity module

Consider an Opportunity record containing the following custom fields:

- Customer Type
- Description
- Estimated Value
- Close Date

When a user creates an Opportunity record, these fields can be displayed within their configured tabs and sections.

The user can enter or select the required information and save the record.

When the same record is opened in the Edit view, the saved custom field values can be displayed for review or modification, depending on the field configuration.


# 3. Working of the custom field framework

## 3.1 How the custom field framework works

The custom field framework allows users to add and manage additional fields in a module without requiring developers to create a separate form element for every field.

Instead of defining each field directly in the code, the application uses a configuration-based approach. The field details are stored in a schema, and the application reads this schema to generate the required fields dynamically.

For example, the Order module may require additional information such as:

- Contract number
- Delivery instructions
- Customer category
- Additional remarks

These fields can be configured through the Custom Field interface. Once the configuration is saved, the Order module can display the fields based on the saved configuration.

### Stages involved in the custom field framework

The custom field framework generally follows these stages:

#### Stage 1 – Field definition

The user creates a custom field through the Custom Field interface.

During this process, the user provides the required field details, such as:

- Field name
- Field type
- Whether the field is mandatory
- Default value
- Placeholder
- Visibility conditions

These details define how the field should behave and appear in the application.

#### Stage 2 – Schema creation

After the field is configured, its details are stored as part of the custom field schema.

The schema contains the information required by the application to identify and display the field.

For example:

```javascript
{
    fieldName: "Contract Number",
    displayType: "text",
    required: true,
    placeholder: "Enter contract number"
}
```

This is a simplified example of a field configuration. The actual schema may contain additional properties depending on the field type and configuration.

#### Stage 3 – Schema retrieval

When the user opens the Order creation or editing page, the application retrieves the custom field schema.

The parent component, `order-overview-v2.vue`, is responsible for preparing the data required by the form and passing the relevant schema and data to the reusable dynamic field component.

#### Stage 4 – Dynamic field rendering

The reusable component, `dynamicFieldsComponent.vue`, receives the schema and uses it to determine which fields should be displayed.

It checks the field type and configuration to render the appropriate interface component.

For example:

| Field type | Corresponding UI component |
|---|---|
| Text | Text input |
| Number | Number input |
| Date | Date picker |
| Dropdown | Dropdown list |
| Checkbox | Checkbox |
| Textarea | Multiline text area |

The component does not need a separately written form element for every configured custom field. It uses the schema to decide which component to display.

#### Stage 5 – User input and data updates

When the user enters information into a custom field, the dynamic field component handles the input and updates the corresponding field data.

The updated data is communicated to the parent component through Vue component communication, such as custom events.

#### Stage 6 – Form submission

When the user submits the Order form, the parent component prepares the required form data.

The custom field values are included in the data submitted for creating or updating the order.

The application can then store the custom field values along with the other order information.

### Overall workflow

```text
User configures custom fields
          |
          v
Custom field schema is created
          |
          v
Order module retrieves the schema
          |
          v
Parent component prepares schema and data
          |
          v
dynamicFieldsComponent.vue receives the data
          |
          v
Fields are rendered dynamically
          |
          v
User enters custom field values
          |
          v
Updated values are sent to the parent
          |
          v
Parent component prepares the form data
          |
          v
Order is created or updated
```

## 3.2 Configuration-driven architecture

The custom field framework follows a configuration-driven architecture.

In this approach, the application does not require developers to manually write separate form elements for every additional field.

Instead, the field configuration is stored in a schema. The application reads the schema and uses the configured properties to decide how each field should be displayed and handled.

### A. Non-configuration-driven architecture

In a non-configuration-driven approach, developers manually create each form field inside the component.

For example:

```vue
<template>
    <div>
        <label>Contract Number</label>
        <input
            type="text"
            v-model="contractNumber"
        />

        <label>Delivery Instructions</label>
        <textarea
            v-model="deliveryInstructions"
        ></textarea>
    </div>
</template>
```

In this approach:

- Each field must be written manually.
- Adding a new field requires code changes.
- Developers must manage the field's input and behavior.
- Similar field implementations may be repeated across different modules.

If the business needs another field, developers may need to update the component and deploy the application again.

### B. Configuration-driven architecture

In a configuration-driven approach, the field details are stored in a schema.

The application reads the schema and generates the required fields dynamically.

For example:

```javascript
const schemaPayload = [
    {
        fieldName: "Contract Number",
        displayType: "text",
        required: true
    },
    {
        fieldName: "Delivery Instructions",
        displayType: "textarea",
        required: false
    }
];
```

The dynamic field component receives this configuration and renders the corresponding fields.

In this approach:

- Field details are maintained through configuration.
- The application determines which UI component to display.
- New fields can be configured without manually writing a separate form element for each field.
- The same reusable component can support different modules.

### C. Comparison between both architectures

| Property | Non-configuration-driven architecture | Configuration-driven architecture |
|---|---|---|
| Field creation | Fields are written manually in code. | Fields are defined through configuration. |
| Adding a field | Usually requires code changes. | Can be handled through the configuration interface. |
| Reusability | Similar code may be repeated. | A reusable component handles different fields. |
| Maintenance | Each component may need individual updates. | Common field-rendering logic can be maintained centrally. |
| Flexibility | Changes depend on the implementation. | Field behavior can be controlled through configuration. |

### D. Three important parts of configuration-driven architecture

The custom field framework mainly depends on three important parts.

#### 1. Schema payload

The `schemaPayload` contains the configuration details of the custom fields.

It defines the field properties, such as:

- Field name
- Field type
- Required status
- Placeholder
- Default value
- Visibility settings
- Other field-specific configuration

Example:

```javascript
const schemaPayload = [
    {
        fieldName: "Contract Number",
        displayType: "text",
        required: true,
        placeholder: "Enter contract number"
    },
    {
        fieldName: "Delivery Instructions",
        displayType: "textarea",
        required: false,
        placeholder: "Enter delivery instructions"
    }
];
```

The dynamic field component reads these properties to determine how each field should be rendered.

#### 2. Data payload

The `dataPayload` contains the values associated with the custom fields.

For example:

```javascript
const dataPayload = {
    "Contract Number": "CNT-1001",
    "Delivery Instructions": "Deliver before 5 PM"
};
```

The data payload is used when displaying existing values in an editing form or when preparing field values for further processing.

The schema describes the field, whereas the data payload contains the value entered for that field.

#### 3. Dynamic field component

The `dynamicFieldsComponent.vue` component is responsible for displaying the configured fields.

It receives the schema and data from the parent component and uses them to generate the appropriate form elements.

The same component can be reused in different modules because it does not depend on a single fixed set of fields.

### Relationship between schema and data

| Property | Schema payload | Data payload |
|---|---|---|
| Purpose | Defines the field configuration. | Stores the field values. |
| Contains | Field name, type, required status, and other settings. | Values entered or selected by the user. |
| Used for | Determining how a field should be displayed. | Displaying and updating the field value. |
| Example | `displayType: "text"` | `"Contract Number": "CNT-1001"` |

Both payloads work together to display and manage custom fields.

## 3.3 Dynamic field rendering

Dynamic field rendering is one of the central capabilities of the custom field framework.

The application does not need a separate manually written form element for every configured additional field.

Instead, the reusable component called `dynamicFieldsComponent.vue` receives the field schema and data as inputs. It uses the configuration to determine which fields should be displayed and which UI component should be used.

### How dynamic field rendering works

The rendering process generally involves the following steps:

1. The parent component retrieves the custom field schema.
2. The parent component prepares the existing field data.
3. Both the schema and data are passed to `dynamicFieldsComponent.vue`.
4. The dynamic field component reads the field configuration.
5. Based on the field type, it selects the corresponding UI component.
6. The configured field is displayed to the user.

### Role of the parent component

In the Order module, `order-overview-v2.vue` acts as the parent component.

It is responsible for preparing the information required by the dynamic field component.

This includes:

- Retrieving the custom field schema.
- Preparing the existing custom field values.
- Passing the schema to the child component.
- Passing the data to the child component.
- Receiving updated values from the child component.

### Role of the dynamic field component

The `dynamicFieldsComponent.vue` component acts as a reusable child component.

Its responsibilities include:

- Receiving the schema and data.
- Reading the field configuration.
- Identifying the configured field type.
- Rendering the appropriate UI component.
- Handling user input.
- Communicating updated values to the parent component.

### Example of dynamic field rendering

Consider the following schema:

```javascript
const schemaPayload = [
    {
        fieldName: "Contract Number",
        displayType: "text",
        required: true
    },
    {
        fieldName: "Delivery Date",
        displayType: "date",
        required: false
    },
    {
        fieldName: "Delivery Instructions",
        displayType: "textarea",
        required: false
    }
];
```

The dynamic field component reads the `displayType` property of each field.

Based on this property, it determines the UI component that should be displayed.

| Field name | Display type | Rendered component |
|---|---|---|
| Contract Number | `text` | Text input |
| Delivery Date | `date` | Date picker |
| Delivery Instructions | `textarea` | Text area |

The rendered fields are based on the schema rather than being individually hardcoded inside the Order form.

### How the component receives schema and data

The parent component passes the required information to the child component through props.

Example:

```vue
<dynamicFieldsComponent
    :schemaPayload="schemaPayload"
    :dataPayload="dataPayload"
/>
```

In this example:

- `schemaPayload` contains the field configuration.
- `dataPayload` contains the existing field values.
- `dynamicFieldsComponent` receives both values through props.

The child component uses these inputs to render the fields and display their corresponding values.

### Field rendering based on configuration

The following is a simplified example of how a component can select a UI element based on the configured field type.

```vue
<template>
    <div
        v-for="field in schemaPayload"
        :key="field.fieldName"
    >
        <label>{{ field.fieldName }}</label>

        <input
            v-if="field.displayType === 'text'"
            type="text"
        />

        <input
            v-else-if="field.displayType === 'number'"
            type="number"
        />

        <input
            v-else-if="field.displayType === 'date'"
            type="date"
        />

        <textarea
            v-else-if="field.displayType === 'textarea'"
        ></textarea>
    </div>
</template>
```

This example demonstrates the basic concept of dynamic rendering. The actual implementation may use reusable UI components, additional conditions, and field-specific logic.

## 3.4 Communication between parent and child components

The custom field framework uses Vue component communication to exchange information between the parent and child components.

In the Order module:

- `order-overview-v2.vue` is the parent component.
- `dynamicFieldsComponent.vue` is the child component.

The parent component prepares the schema and data. The child component uses this information to display the custom fields.

When the user changes a field value, the child component communicates the updated information back to the parent.

### Parent-to-child communication using props

In Vue, props are used to pass data from a parent component to a child component.

The parent component provides the required data through attributes in the child component.

Example:

```vue
<dynamicFieldsComponent
    :schemaPayload="schemaPayload"
    :dataPayload="dataPayload"
/>
```

Here, `schemaPayload` and `dataPayload` are passed from the parent component to the child component.

The child component declares these values as props.

Example:

```javascript
props: {
    schemaPayload: {
        type: Array,
        default: () => []
    },

    dataPayload: {
        type: Object,
        default: () => ({})
    }
}
```

**Purpose of these props:**

| Prop | Purpose |
|---|---|
| `schemaPayload` | Provides the custom field configuration. |
| `dataPayload` | Provides the existing custom field values. |

The child component uses these props to identify the fields and display their values.

### Child-to-parent communication using events

When the user changes a custom field value, the child component needs to communicate the updated information to the parent component.

Vue provides `$emit` to send custom events from a child component to its parent.

Example:

```javascript
this.$emit("updated-payload", updatedData);
```

In this example:

- `$emit` is used to send an event.
- `updated-payload` is the custom event name.
- `updatedData` contains the updated field information.

The parent component listens for this event.

Example:

```vue
<dynamicFieldsComponent
    :schemaPayload="schemaPayload"
    :dataPayload="dataPayload"
    @updated-payload="updateFieldValue"
/>
```

When the child component emits `updated-payload`, the parent component executes the `updateFieldValue` method.

Example:

```javascript
methods: {
    updateFieldValue(updatedData) {
        this.dataPayload = updatedData;
    }
}
```

This is a simplified example of the communication process. The actual implementation may update or merge the received values based on the application's data structure.

### Important Vue concepts used in communication

| Vue concept | Purpose |
|---|---|
| `props` | Passes information from the parent component to the child component. |
| `$emit` | Sends an event from the child component to the parent component. |
| Event listener | Allows the parent component to respond to an event emitted by the child. |
| Method | Executes the required logic when the event is received. |

### Parent and child communication flow

```text
order-overview-v2.vue
        |
        | Passes schemaPayload and dataPayload
        v
dynamicFieldsComponent.vue
        |
        | Displays configured fields
        |
        | User changes a field value
        v
Child component prepares updated data
        |
        | Emits updated-payload
        v
Parent component receives the event
        |
        v
Parent updates the form data
```

## 3.5 Field validation and visibility rules

The custom field framework supports field-level configuration that controls how a field behaves in the form.

Two important aspects of this configuration are field validation and field visibility.

### A. Field validation

Field validation determines whether the user has entered the required information correctly.

For example, a field can be configured as mandatory. In that case, the user must provide a value before submitting the form.

The field schema may contain a property such as `required` to identify whether the field is mandatory.

Example:

```javascript
{
    fieldName: "Contract Number",
    displayType: "text",
    required: true
}
```

In this example, the Contract Number field is configured as a mandatory field.

### Common validation properties

| Property | Purpose |
|---|---|
| `required` | Determines whether the field must contain a value. |
| `displayType` | Identifies the type of field to be displayed. |
| `placeholder` | Displays guidance inside the input field. |
| Default value | Provides an initial value for the field, when configured. |

The exact validation properties available depend on the field type and the application's implementation.

### B. Field visibility

Field visibility determines whether a configured field should be displayed to the user.

Not every configured field needs to be displayed in every situation. Some fields may depend on other field values or configuration conditions.

For example:

- A delivery-related field may be displayed only when delivery is required.
- A customer-specific field may be displayed only for a particular customer type.
- An additional field may remain hidden until a condition is satisfied.

The framework can use visibility-related configuration to control whether a field should be rendered.

### Example of a visibility condition

The following is a simplified example:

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

Here, `others.isVisible` represents a visibility-related configuration.

The actual application may contain additional conditions that determine whether a field is displayed.

### Visibility condition in the rendering process

A simplified visibility check may look like this:

```javascript
field.show && field?.others?.isVisible
```

This condition checks whether:

- `field.show` is true.
- `field.others.isVisible` is true.

If both conditions are satisfied, the field can be displayed.

The optional chaining operator (`?.`) is used to safely access a property when an intermediate object may be unavailable.

### Difference between validation and visibility

| Property | Field validation | Field visibility |
|---|---|---|
| Purpose | Checks whether the entered value meets the required conditions. | Controls whether the field is displayed. |
| Main concern | User input | Field display |
| Example | A mandatory Contract Number must contain a value. | Delivery Instructions are displayed only when delivery is required. |
| Effect | Can prevent form submission when validation fails. | Can hide or display a field based on conditions. |

Validation and visibility are separate concepts. A field can be visible but optional, visible and mandatory, or hidden based on its configured conditions.

## 3.6 Custom logic and data mapping

The custom field framework can use additional logic to control how fields behave and how their values are processed.

This logic helps the application handle field-specific requirements that cannot be managed through basic field configuration alone.

Custom logic may be applied at different levels depending on the requirement.

### A. Field-level custom logic

Field-level custom logic is associated with an individual field.

It controls how a particular field behaves based on its configuration or user input.

Examples include:

- Showing or hiding a field based on another field's value.
- Applying a condition to a field.
- Updating a field value based on user input.
- Handling specific field-related behavior.

For example, a field may be displayed only when the selected Customer Type is Business.

The application checks the configured condition and determines whether the field should be displayed.

### B. Section-level custom logic

Section-level custom logic is applied to a group of fields or a particular section.

It can be used when multiple fields need to follow a common condition or behavior.

Examples include:

- Controlling the visibility of a group of fields.
- Applying conditions to multiple fields.
- Managing section-specific behavior.
- Handling relationships between fields in the same section.

### C. Data mapping

Data mapping is the process of connecting the configured custom field information with the data structure used by the application.

The schema describes the field configuration, while the data payload contains the corresponding values.

The application must identify which value belongs to which configured field when displaying, updating, or submitting the form.

For example:

**Schema payload**

```javascript
const schemaPayload = [
    {
        fieldName: "Contract Number",
        displayType: "text",
        required: true
    }
];
```

**Data payload**

```javascript
const dataPayload = {
    "Contract Number": "CNT-1001"
};
```

The schema identifies the field and its configuration. The data payload contains the value associated with that field.

### D. Updating custom field values

When a user enters or changes a value, the dynamic field component handles the input and communicates the updated data to the parent component.

A simplified method may look like this:

```javascript
updateFieldValue(field, value) {
    this.dataChunk[field.fieldName] = value;
}
```

This example demonstrates the basic idea of updating a field value. The actual implementation may use a schema key, field identifier, or another mapping property rather than `field.fieldName` directly.

The parent component can then use the updated data when preparing the form submission.

### E. Example of custom logic

Consider a Customer Type field with two possible values:

- Individual
- Business

When the user selects Business, additional business-related fields may need to be displayed.

The application checks the selected value and applies the corresponding visibility logic.

Simplified example:

```javascript
if (customerType === "Business") {
    showBusinessFields = true;
} else {
    showBusinessFields = false;
}
```

This is a conceptual example of conditional field behavior. The actual implementation may use configured scripts, schema properties, or component methods.

If a custom logic script is available in the application, its complete implementation should be examined before describing its full behavior. A partial script should not be treated as the complete business rule.

### F. Data preparation and initialization

Before the fields are displayed, the application may need to prepare the schema and existing field values.

Methods such as `getSchema()`, `generateSkeletonAndDefaults()`, and `getSchemaDetails()` may be involved in retrieving and preparing the information required by the dynamic field component.

The following examples explain the general purpose of these operations. They are simplified illustrations and should not be treated as exact copies of the application's implementation.

#### Retrieving the schema

```javascript
async getSchema() {
    const schema = await this.loadSchemaFromStoreOrAPI();

    this.schemaPayload = schema;
}
```

The purpose of this operation is to retrieve the custom field configuration and make it available to the component.

The actual application may retrieve the schema through its store, API calls, or other existing data-loading methods.

#### Preparing default values

```javascript
generateSkeletonAndDefaults() {
    this.dataPayload = {};

    this.schemaPayload.forEach(field => {
        this.dataPayload[field.fieldName] =
            field.defaultValue || "";
    });
}
```

This simplified example demonstrates how an initial data structure can be prepared using the configured fields.

The actual application may contain additional handling for different field types, default values, and special configurations.

#### Preparing schema details

```javascript
getSchemaDetails() {
    // Prepare the field configuration
    // and the corresponding field data.
}
```

This represents the general purpose of schema preparation.

The actual implementation may include additional processing for special field types and configurations, such as site addresses, tables, pricing tables, and default values.

### G. Important methods and properties

| Method or property | Purpose |
|---|---|
| `getSchema()` | Retrieves the custom field schema. |
| `generateSkeletonAndDefaults()` | Helps prepare the initial field data and default values. |
| `getSchemaDetails()` | Helps prepare the schema information required by the component. |
| `schemaPayload` | Contains the custom field configuration. |
| `dataPayload` | Contains the custom field values. |
| `dataChunk` | Holds or processes field data within the component, depending on the implementation. |
| `rightLists[schemaFilter]` | Accesses a list using the configured schema filter. |
| `updateFieldValue()` | Handles updating a field value. |
| `field.show` | Represents a field display condition. |
| `field?.others?.isVisible` | Accesses the visibility configuration safely. |

These methods and properties work together to retrieve, prepare, display, and update custom field information. Their exact responsibilities should be understood from the corresponding implementation in the application.
