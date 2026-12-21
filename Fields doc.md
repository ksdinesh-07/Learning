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

The Fields framework in the Halleyx BSS platform provides a centralized interface to organize, configure, and manage field information across supported application modules.

Different application modules handle different business operations and require different types of information. The Fields framework allows authorized users to manage these requirements through a common configuration interface.

The framework provides a structured approach to organizing field configurations using segments, tabs, sections, and fields. Users can create the required structure, configure field properties, define field behaviour, and control how information is displayed within the respective application modules.

Instead of managing each field configuration separately within individual modules, users can use the Fields interface to manage these configurations through a common framework.

The framework supports the following major functionalities:

- **Segment Management:** Allows users to create segments to organize field configurations within a module. Users can define segment details such as its name, icon, position, and table type.
- **Tab Management:** Allows users to create tabs within the configuration to divide information into different categories and make navigation easier.
- **Section Management:** Allows users to create sections within tabs to group related fields and maintain an organized layout.
- **Field Management:** Allows users to add and configure fields within sections. Users can define field properties such as names, labels, types and other available options.
- **Visibility and Validation:** Provides options to define conditions that control when fields are displayed and how user-entered information is validated.
  <img width="1326" height="736" alt="Gemini_Generated_Image_3441e307b4675028" src="https://github.com/user-attachments/assets/0fef1dad-da3a-4aa9-a4f7-bbdcd1625688" />
- ** Custom Logic:** Supports additional field behaviour through custom logic and data mapping options.
- **Table Configuration:** Allows users to select the fields displayed in the module landing tables, arrange their display order, and configure filter options.
- **Save ** Allows users to save configuration changes to the respective application modules.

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

After publishing, the application uses the updated configuration to display and handle the corresponding information within the supported module.

The following sections explain each configuration option and its usage in detail.

## 2.7 Accessing the Field module

The Fields module can be accessed through the Settings area of the Halleyx BSS. Users can select the required business module and configure additional fields according to their requirements.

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
<img width="1127" height="628" alt="Screenshot 2026-12-21 075456" src="https://github.com/user-attachments/assets/dcce3e53-89a8-484f-8a75-7ceff86509e0" />

### 2.8.2 Add Segment

The Add Segment option allows users to create a segment within the selected module.

While creating a segment, users can provide details such as:

- **Segment name:** Defines the name of the segment.
- **Icon name:** Specifies the icon associated with the segment.
- **Position:** Determines the position of the segment.
- **Table type:** Specifies whether the segment uses a Single or Multiple table type.
- **Schema name:** Identifies the schema associated with the segment.

These details help organize the field configuration according to the module's requirements.

### 2.8.3 Tabs

Tabs help divide the configuration into separate categories within a segment.

Users can select a tab to access the sections and fields organized under it. This makes it easier to manage configurations when a module contains different groups of information.

### 2.8.4 Save

The Save option makes the saved configuration changes available in the respective application module.

Users should save their configuration changes before publishing them. Once published, the updated configuration can be used by the corresponding module.

### 2.8.5 List Configuration

The List Configuration option allows users to manage the fields displayed in the module's landing table.

Users can select the required table and configure its displayed columns using the available options.
<img width="1127" height="629" alt="Screenshot 2026-12-21 081749" src="https://github.com/user-attachments/assets/e0065f5a-cb9b-45b8-acba-1e7fef01bcaf" />


The configuration includes:

- **Choose Table:** Selects the table for which the configuration needs to be managed.
- **Table Data View:** Displays the available table configuration.
- **Available Fields:** Lists the fields that can be added to the table.
- **Table Fields:** Displays the fields selected for the table.
- **Field arrangement:** Allows users to organize the order in which the selected fields appear.

After making the required changes, users can save the table configuration or cancel the changes.

### 2.8.6 Add Section

The Add Section option allows users to create sections within a selected tab.

Sections help group related fields and organize the information displayed in the module's form.

Users can configure the section using the available options, such as its layout, column names, data layout, and expandable behaviour.

### 2.8.9 Add Field

The Add Field option allows users to add an additional field to a section.

After adding a field, users can configure its available properties and behaviour through the configuration options.
<img width="1123" height="577" alt="Screenshot 2026-12-21 081250" src="https://github.com/user-attachments/assets/095f0aed-2eed-46e8-86d1-265f1491b63b" />

These options include:

- **Configuration:** Defines the basic properties of the field.
- **Visibility Rule:** Specifies the conditions under which the field should be displayed.
- **Field Validation:** Defines the validation conditions for the field.
- **Custom Logic:** Provides options to configure additional behaviour and logic for the field.

The available settings may vary depending on the selected field type and configuration.

The following sections explain these options and how to use them while managing field configurations.

### 2.8.10 Field configuration

After selecting the Add Field option, the application opens the field configuration page. This page contains the settings required to define the field properties and control its behaviour.

The field configuration page contains four tabs:

1. Configuration
2. Visibility Rule
3. Field Validation
4. Custom Logic

Each tab provides different settings to define the field properties, visibility conditions, validation rules, and additional behaviour.

<img width="1074" height="632" alt="add fields" src="https://github.com/user-attachments/assets/bfedbc33-16ee-4838-8819-c14961ca1329" />

#### A. Configuration

The Configuration tab contains the basic settings required to define a field and control how it appears in the module.

<img width="1127" height="623" alt="edit field" src="https://github.com/user-attachments/assets/aedc7f0e-b9a8-4179-bac2-11b378b4a96b" />

**1. Field name**

Defines the unique name used to identify the field within the application.

For example, `customerType` can be used as the field name for a Customer Type field.

**2. Source – landing table**

The source settings define the field's source path for different landing table views.

The available fields are:

- **Source – Landing Table (All):** Defines the source path for the All view.
- **Source – Landing Table (Organization):** Defines the source path for the Organization view.
- **Source – Landing Table (Individual):** Defines the source path for the Individual view.

For example, the source path may be `.type.customerType`.

**3. Label name**

Defines the display name shown to users when they view the field.

The configuration supports language-specific labels:

For example:

- **Label Name – English:** Defines the field label in English.
- **Label Name – French:** Defines the field label in French.

These options allow the application to display field labels in the supported languages.

**4. Description**

Allows users to enter a description explaining the purpose of the field.

The description helps users understand what information should be entered or selected.

**5. Input type**

Determines the type of input control used to display the field in the module form.

For example, the interface may provide input types such as Address,Buttons,Cards,Collection,Checkbox,Currency,Date,DropDown,Email,Foemula,Header,Multiselect,Password,Table,Phone number,Multiselect.text fields, selection fields, and etc.

The available input types determine how users interact with the field.

**6. Select label position**

Determines the position in which the field's option labels are displayed.

For example, the Horizontal option displays the labels horizontally.

**7. Additional field settings**

The Configuration tab also provides checkboxes to control specific field properties.

| Option | Description |
|---|---|
| Mandatory | Marks the field as required. |
| Hide Field | Controls whether the field is hidden in the form. |
| Hide Field in Create mode | Hides the field specifically in the Create view. |
| Read Only | Displays the field without allowing users to edit its value. |
| Tooltip Description | Provides additional explanatory information through a tooltip. |

**8. Input value preference**

This setting determines how the input options or values for a field are provided.

The available options are:

- **Enter Manually:** Allows users to provide the input values manually.
- **Choose from Picklist:** Allows users to select values from a configured picklist.
- **Dynamic:** Allows input values to be provided dynamically.

**9. Values**

The Values area allows users to add the options that should be available for selection in the field.

For example, a Customer Type field may contain options representing different customer categories.

**10. Enable sort**

This checkbox enables sorting for the configured field values.

#### B. Visibility rule

The Visibility Rule tab allows users to define conditions that control when a field should be displayed.

A visibility rule can be enabled or disabled using the toggle provided on the page.

The page displays the field name and input type for reference while configuring the rule.

<img width="1124" height="626" alt="Screenshot 2026-12-17 080426" src="https://github.com/user-attachments/assets/ac5e021e-52ae-4e74-beb8-130663befc57" />

**1. Enable visibility rule**

The toggle controls whether the visibility rule is active.

When enabled, the configured conditions determine the field's visibility.

**2. Condition matching**

The When option determines how multiple conditions are evaluated.

The available matching options include:

- **All:** Requires all configured conditions to match.
- **Any:** Allows the rule to match when at least one configured condition matches.

**3. Rule configuration**

Each rule allows users to select a field and define a condition for evaluating its value.

For example:

- Field: Contact type
- Condition: Is empty

This means the rule checks whether the selected Contact type field has an empty value.

**4. Add condition**

The Add Condition option allows users to add additional conditions to the visibility rule.

Multiple conditions can be combined using the selected All or Any matching option.

**5. Action**

The final dropdown determines the action to perform when the configured conditions are satisfied.

For example, the Show field action allows users to control whether the field is displayed based on the configured conditions.

#### C. Field validation

The Field Validation tab allows users to define conditions for validating the value entered or selected in a field.

These rules help ensure that the information provided by users meets the configured requirements.

A toggle is available to enable or disable field validation.

<img width="1125" height="626" alt="Screenshot 2026-12-17 080545" src="https://github.com/user-attachments/assets/970d8279-96dc-42f0-a1bb-dc38012e1d4a" />

**1. Enable field validation**

The toggle controls whether the configured validation rules are active.

When enabled, the application evaluates the configured validation conditions.

**2. Rule configuration**

Users can select a condition to determine when validation should be applied.

For example, the Is empty condition checks whether the field has been left without a value.

**3. Validation message – English**

Allows users to enter the validation message displayed in English when the configured validation condition is met.

**4. Validation message – French**

Allows users to provide the corresponding validation message in French.

This supports displaying validation messages in different supported languages.

**5. Add condition**

The Add Condition option allows users to configure additional validation conditions.

This provides flexibility when a field requires more than one validation rule.

#### D. Custom logic

The Custom Logic tab provides an area for defining additional behaviour for a field through custom logic.

<img width="1127" height="620" alt="Screenshot 2026-12-17 080716" src="https://github.com/user-attachments/assets/e25969fb-9c03-400b-be1c-fcd4eb28349e" />

It is intended for cases where the standard field configuration, visibility rules, and validation options do not cover the required behaviour.

The supported input options and JavaScript implementation should follow the options provided in the application.

### 2.8.11 Saving field configuration

After configuring the required field properties and rules, users can select the **Save** option to save the field configuration.

The **Cancel** option allows users to exit the configuration page without proceeding with the save action.

### 2.8.12 Managing segments

Segments provide an additional way to organize the Fields module configuration within a selected business module.

The **Add Segment** option is available on the Fields module configuration page. Users can create segments by providing the required details, selecting a table type, and specifying the associated schema name.

<img width="1127" height="628" alt="Screenshot 2026-12-17 081434" src="https://github.com/user-attachments/assets/2af540d7-9fa7-45df-aa28-1a76b1627612" />

#### 2.8.12.1 Purpose of segments

Managing segments helps users organize the Fields module configuration according to the requirements of a business module.

Segments provide the following benefits:

- Organize configuration into separate segments.
- Identify different segments using meaningful names and icons.
- Control the display order of segments.
- Specify the table type for a segment.
- Associate a schema name with the segment.

#### 2.8.12.2 Adding a segment

Users can create a new segment by selecting the **Add Segment** option available on the Fields module configuration page.

When users select this option, the application opens the Add Segment window. This window contains the following configuration fields.

**A. Segment name**

The Segment Name field allows users to enter the name of the segment.

The name should clearly identify the purpose or category of the segment within the selected module.

**Example:** Customer Information.

**B. Icon name**

The Icon Name field allows users to specify the icon associated with the segment.

The icon helps visually identify the segment within the application interface.

**C. Position**

The Position field determines the order in which the segment is arranged within the module.

Users can specify a position to control where the segment appears in relation to other segments.

**Example:** Entering `2` assigns the segment the second position in the configured order.

**D. Table type**

The Table Type option determines the table structure selected for the segment.

The available options are:

- **Single:** Selects a single-table type for the segment.
- **Multiple:** Selects a multiple-table type for the segment.

Users should choose the appropriate option based on the required data structure.

**E. Schema name**

The Schema Name field allows users to enter the schema name associated with the segment.

It identifies the schema associated with the segment's data configuration.

Users should provide the appropriate schema name according to the application's configuration requirements.

**F. Add and cancel**

After entering the required information, users can select one of the following actions:

- **Add:** Creates the segment using the provided configuration.
- **Cancel:** Closes the Add Segment window without adding the segment.

The close icon in the top-right corner can also be used to close the window.

#### 2.8.12.3 Expected result

After successfully adding the segment, it becomes available within the Fields module configuration page.

The segment is arranged according to its configured position and associated settings.

#### 2.8.12.4 Managing existing segments

Users may need to review or modify existing segments when the configuration requirements of a module change.

Before modifying or removing a segment, users should review its associated configuration to ensure that the changes do not affect information that is still required.

### 2.8.13 Configuring List 

Table Configuration allows users to customize the fields displayed in the landing table of a selected business module.

It provides options to select the required table, choose the table data view, add or remove displayed fields, and control whether fields are available in the filter.

Users can access this configuration by selecting the **Table Configuration** option on the Fields module configuration page.

When users select this option, the application opens the Table Configuration panel.

<img width="1127" height="624" alt="Screenshot 2026-12-17 081706" src="https://github.com/user-attachments/assets/2aedb573-358e-4f33-a444-9a71c4a294e8" />

#### 2.8.13.1 Purpose of table configuration

Table Configuration helps users customize the presentation of records within a module's landing table.

It provides the following capabilities:

- Select the table view to configure.
- Choose the data view for the selected table.
- Select the fields to display in the table.
- Control which fields are available for filtering.
- Organize the fields displayed in the table.

#### 2.8.13.2 Understanding the table configuration panel

The Table Configuration panel contains the following options.

**A. Choose table**

The Choose Table dropdown allows users to select the landing table for which they want to configure the displayed fields.

For example, the interface may show **Landing table (All)** as the selected option.

This allows users to configure the fields displayed in the All records landing table.

**B. Table data view**

The Table Data View dropdown allows users to select the data view associated with the selected table.

For example, the interface may show **Record view (Parent Order Level) table** as the selected option.

The selected data view determines the table structure for which the field configuration is being managed.

**C. Available fields**

The Available Fields section displays the fields that can be added to the selected table.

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

**E. Table fields**

The Table Fields section displays the fields selected for inclusion in the landing table.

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

#### 2.8.13.3 Adding and organizing table fields

Users can configure the landing table by selecting the required fields from the Available Fields section.

The selected fields are included in the Table Fields section.

Users can organize the selected fields using the available ordering controls.

This allows users to determine which information should appear in the table and how the columns should be arranged.

#### 2.8.13.4 Configuring filter fields

Users can enable the **Show in Filter** option for the fields that should be available for filtering.

This provides a way to make relevant field information available when users need to search or narrow down records in the module.

#### 2.8.13.5 Saving table configuration

After completing the required table configuration, users can select one of the following actions:

- **Save:** Saves the configured table fields and filter settings.
- **Cancel:** Closes the Table Configuration panel without saving the current changes.

### 2.8.14 Publishing Fields module configuration

After completing the Fields module configuration, users can publish the changes to apply them to the selected business module.

The **Publish** option is available on the Fields module configuration page. It is used to make the configured changes available according to the application's publishing workflow.

<img width="1124" height="623" alt="Screenshot 2026-12-17 082159" src="https://github.com/user-attachments/assets/f723907c-8604-4848-aa63-95d6c7349c92" />

#### 2.8.14.1 Purpose of publishing

Publishing is the step used to apply the completed Fields module configuration.

It helps make the configured changes available for use in the selected business module.

#### 2.8.14.2 Before publishing

Before publishing, users should review the complete configuration to ensure that all required settings have been provided.

The following items should be checked:

- **Segments:** Verify the segment names, icons, positions, table types, and schema names.
- **Tabs:** Ensure that the required tabs are configured.
- **Sections:** Check that sections are organized under the appropriate tabs.
- **Fields:** Verify field names, labels, input types, and other field properties.
- **Visibility Rules:** Review the conditions controlling field visibility.
- **Field Validation:** Verify the configured validation conditions and messages.
- **Custom Logic:** Review any custom logic added to sections or fields.
- **List Configuration:** Confirm that the required table fields and filter options are configured correctly.

#### 2.8.14.3 Publishing the configuration

Follow the steps below to publish the Fields module configuration:

1. Open the Fields module configuration page for the required module.
2. Review the configured segments, tabs, sections, and fields.
3. Verify the Table Configuration settings.
4. Ensure that the required changes have been completed.
5. Select the **Publish** option.
6. Follow any confirmation or additional steps displayed by the application.

### 2.8.15 Viewing and using configured fields in the selected module

After publishing the Fields module configuration, users can access the configured fields through the supported views of the selected business module.

The fields are displayed according to their configuration settings, including field type, mandatory status, visibility rules, and other properties.

For example, when fields are configured for the Opportunity module, users can access them while creating or editing an opportunity record.

#### 2.8.15.1 Viewing fields in the Create view

The Create view allows users to enter information when creating a new record.

When users open the Create page of the selected module, the configured fields are displayed in their respective tabs and sections, according to the configuration.

Users can interact with the fields based on their input types.

For example:

- Text fields allow users to enter text.
- Radio Select fields allow users to select an available option.
- Multi Line Text fields allow users to enter longer descriptions.
- Mandatory fields require users to provide a value.

The fields may also follow configured visibility rules and other field properties.

#### 2.8.15.2 Viewing fields in the Edit view

The Edit view allows users to update information associated with an existing record.

When users open an existing record for editing, the configured fields are displayed according to their settings.

Users can update the field values where editing is permitted.

Fields configured as **Read Only** cannot be modified by users through the form.


#### 2.8.15.3 Viewing fields in the landing table

Fields configured through Table Configuration can also be displayed in the selected module's landing table.

The displayed columns depend on the fields selected in the Table Fields section.

Users can view the configured information in the corresponding table view.

Fields enabled through **Show in Filter** can also be made available for filtering records.

#### 2.8.15.5 Example: Opportunity module

Consider an Opportunity record containing the following fields:

- Customer Type
- Description
- Estimated Value
- Close Date

When a user creates an Opportunity record, these fields can be displayed within their configured tabs and sections.

The user can enter or select the required information and save the record.

When the same record is opened in the Edit view, the saved field values can be displayed for review or modification, depending on the field configuration.

# 3. Working of the Fields module framework

## 3.1 How the Fields module framework works

The Fields module framework allows users to create, configure, and manage additional fields within a business module. It follows a configuration-driven approach in which the application uses the saved field schema to generate and display the required fields dynamically.

The framework connects field configuration, schema management, dynamic rendering, data handling, and form submission to provide a flexible way of managing fields.

### A. Field definition

Field definition is the initial stage of the Fields module framework. Users can create fields by providing the required details, such as field name, field type, default value, and other available properties.

For example, a user can create a field named `Contract Number` and select the appropriate field type.

The configured field details determine how the field should be displayed and how it should behave within the module.

### B. Schema creation

After configuring the required fields, the application prepares and stores the field configuration as a schema.

The schema contains the information required by the application to identify each field and determine its properties.

For example:

```javascript
{
    fieldName: "Contract Number",
    displayType: "text",
    required: true,
    placeholder: "Enter contract number"
}
```

This configuration describes a text field named Contract Number, which is mandatory and displays a placeholder to guide the user.

### C. Schema retrieval

When a user opens a module, the application retrieves the corresponding schema to identify the fields configured for that module.

The retrieved schema provides the information required to prepare and display the fields.

For example, when a user opens the Order module, the application retrieves the configured Order schema and prepares the fields based on the saved configuration.

### D. Dynamic field rendering

After retrieving the schema, the application processes the field configurations and displays the corresponding UI elements.

The dynamic field component identifies the configured field type and renders the appropriate input element.

For example:

- Text configuration displays a text input.
- Number configuration displays a number input.
- Date configuration displays a date picker.
- Dropdown configuration displays a selection list.
- Textarea configuration displays a multiline input.

This allows the application to display different field types using a reusable component.

### E. User input and data updates

Once the fields are displayed, users can enter new information or update existing values.

The dynamic field component handles the user input and updates the corresponding field data. The updated information can then be communicated to the parent component for further processing.

### F. Form submission

After entering the required information, users can submit the form.

Before submission, the application processes the configured field values and prepares the data required by the module.

The prepared data is then passed through the module's existing create or update process, depending on the operation being performed.

### G. Overall workflow

The following diagram represents the general workflow of the Fields module framework.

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
Data synchronization
        |
        v
Form submission
        |
        v
Module data saved or updated
```

## 3.2 Configuration-driven architecture

The Fields module follows a configuration-driven architecture. Instead of manually creating every form field inside the component, the application uses the saved field configuration to generate the required fields dynamically.

This approach helps manage fields through configuration and reduces the need for individual code changes whenever supported field configurations are modified.

### A. Non-configuration-driven architecture

In a non-configuration-driven approach, developers manually define individual fields inside the application component.

For example:

```html
<input type="text" placeholder="Enter name" />
<input type="number" placeholder="Enter quantity" />
<input type="date" />
```

In this approach, the field structure is directly defined in the component. Adding or modifying fields generally requires changes to the application code.

### B. Configuration-driven architecture

In a configuration-driven approach, field details are maintained in a schema. The application reads the schema and displays the corresponding fields using a reusable dynamic component.

For example:

```javascript
const schemaPayload = [
    {
        fieldName: "Customer Name",
        displayType: "text"
    },
    {
        fieldName: "Quantity",
        displayType: "number"
    },
    {
        fieldName: "Delivery Date",
        displayType: "date"
    }
];
```

The dynamic component processes the configuration and displays the corresponding input elements.

### C. Comparison between both architectures

| Non-configuration-driven architecture | Configuration-driven architecture |
|---|---|
| Fields are manually defined in components. | Fields are defined through configuration. |
| Changes may require code modifications. | Supported changes can be managed through configuration. |
| Field structure is closely connected to the component code. | Field structure is separated from the rendering component. |
| Individual field implementations may be repeated. | Reusable components can render different field types. |

### D. Schema payload

The schema payload contains the configuration details of the fields.

It describes how each field should be displayed and identifies its available properties.

A schema payload may contain information such as:

- Field name
- Field type
- Default value
- Placeholder
- Mandatory or required settings
- Visibility configuration
- Additional field properties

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
        fieldName: "Contract Date",
        displayType: "date",
        required: false
    }
];
```

### E. Data payload

The data payload contains the actual values associated with the configured fields.

It is used to display existing information and process values entered or updated by users.

Example:

```javascript
const dataPayload = {
    "Contract Number": "CNT-1001",
    "Contract Date": "2026-12-21"
};
```

In this example, the data payload contains the values corresponding to the fields defined in the schema.

### F. Dynamic field component

The dynamic field component acts as a reusable rendering component. It receives the field configuration and corresponding data, processes the information, and displays the appropriate UI elements.

For example, the same component can display text, number, date, and dropdown fields based on the received configuration.

### G. Relationship between schema and data

The schema and data payload work together to display and manage the configured fields.

| Schema payload | Data payload |
|---|---|
| Contains field configuration. | Contains field values. |
| Defines the field name and type. | Stores the corresponding information. |
| Determines how the field should be displayed. | Determines what value should be displayed. |
| Used during field rendering. | Used during data handling and submission. |

For example, the schema identifies `Contract Number` as a text field, while the data payload contains its value, `CNT-1001`.

The application uses both pieces of information to display the field with its corresponding value.

## 3.3 Dynamic field rendering

Dynamic field rendering allows the application to display fields based on the saved configuration rather than relying on individually hardcoded form elements.

The parent component prepares the required information, and the dynamic field component processes that information to generate the corresponding UI elements.

### A. Parent component

The parent component is responsible for preparing and managing the information required by the dynamic field component.

In the Order module, `order-overview-v2.vue` is an example of a parent component involved in managing the order form.

Its responsibilities may include:

- Retrieving the required schema.
- Preparing existing field data.
- Passing the schema and data to the child component.
- Receiving updated field information.
- Handling the form's create or update process.

### B. Dynamic field component

The `dynamicFieldsComponent.vue` component acts as a reusable child component that processes the field configuration and displays the corresponding UI elements.

Its responsibilities may include:

- Reading the field configuration.
- Identifying the configured field type.
- Rendering the appropriate input element.
- Handling user input.
- Communicating updated information to the parent component.

### C. Field rendering process

The component reads the schema and determines the appropriate UI element based on the configured field type.

For example:

| Configured field type | Corresponding UI element |
|---|---|
| Text | Text input |
| Number | Number input |
| Date | Date picker |
| Dropdown | Dropdown list |
| Textarea | Multiline text input |
| Checkbox | Checkbox input |

The application uses the configured field type to determine which input element should be displayed.

### D. Field rendering based on configuration

Consider the following simplified schema:

```javascript
const schemaPayload = [
    {
        fieldName: "Customer Name",
        displayType: "text"
    },
    {
        fieldName: "Quantity",
        displayType: "number"
    },
    {
        fieldName: "Delivery Date",
        displayType: "date"
    }
];
```

The dynamic component processes each configuration and renders the corresponding input element.

A simplified Vue template may look like this:

```html
<div v-for="field in schemaPayload" :key="field.fieldName">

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

</div>
```

This example demonstrates the basic concept of rendering different input elements based on the configured field type. The actual application may use reusable UI components and additional conditions.

### E. Passing schema and data through props

The parent component can pass the required schema and data to the dynamic field component using Vue props.

Simplified example:

```html
<dynamic-fields-component
    :schema-payload="schemaPayload"
    :data-payload="dataPayload"
/>
```

Here:

- `schemaPayload` contains the field configuration.
- `dataPayload` contains the corresponding field values.

The child component receives these properties and uses them to render and manage the configured fields.

## 3.4 Communication between parent and child components

The parent and child components communicate to exchange field configuration and updated field values.

In Vue, this communication is generally handled using props and custom events.

### A. Parent-to-child communication using props

Props are used to pass information from a parent component to a child component.

For example, the parent component can pass the schema and data payload to the dynamic field component.

```html
<dynamic-fields-component
    :schema-payload="schemaPayload"
    :data-payload="dataPayload"
/>
```

The child component receives the information through its declared props.

Simplified example:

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

This allows the child component to access the information prepared by the parent component.

### B. Child-to-parent communication using events

When a user updates a field, the child component can communicate the updated information to the parent component using Vue custom events through `$emit`.

Simplified example:

```javascript
this.$emit("field-updated", {
    fieldName: field.fieldName,
    value: newValue
});
```

The child component emits an event named `field-updated` along with the updated field information.

The parent component listens for the event:

```html
<dynamic-fields-component
    :schema-payload="schemaPayload"
    :data-payload="dataPayload"
    @field-updated="handleFieldUpdate"
/>
```

The parent component can then process the received information.

```javascript
methods: {
    handleFieldUpdate(updatedField) {
        this.dataPayload[updatedField.fieldName] =
            updatedField.value;
    }
}
```

These examples demonstrate the general communication approach. The actual event names and data structures depend on the application's implementation.

### C. Data synchronization

Data synchronization ensures that updated field values are available to the parent component for further processing.

The general process is:

1. The parent passes the field configuration and existing data to the child.
2. The child displays the configured fields.
3. The user enters or updates a value.
4. The child communicates the updated information through an event.
5. The parent receives the updated information.
6. The parent prepares the data for further processing.

### D. Parent and child communication flow

```text
       Parent component
              |
              | Props
              v
    Dynamic field component
              |
              v
       User updates field
              |
              | $emit
              v
       Parent component
              |
              v
       Updated form data
```

Props and events help separate the responsibilities of the parent and child components while allowing them to work together.

## 3.5 Field validation and visibility rules

The Fields module supports field-level configuration that controls how a field behaves within the form.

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

### B. Common validation properties

| Property | Purpose |
|---|---|
| `required` | Determines whether the field must contain a value. |
| `displayType` | Identifies the type of field to be displayed. |
| `placeholder` | Displays guidance inside the input field. |
| Default value | Provides an initial value for the field, when configured. |

The exact validation properties available depend on the field type and the application's implementation.

### C. Field visibility

Field visibility determines whether a configured field should be displayed to the user.

Not every configured field needs to be displayed in every situation. Some fields may depend on other field values or configuration conditions.

For example:

- A delivery-related field may be displayed only when delivery is required.
- A customer-specific field may be displayed only for a particular customer type.
- An additional field may remain hidden until a condition is satisfied.

The framework can use visibility-related configuration to control whether a field should be rendered.

### D. Visibility conditions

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

A simplified visibility check may look like this:

```javascript
field.show && field?.others?.isVisible
```

This condition checks whether:

- `field.show` is true.
- `field.others.isVisible` is true.

If both conditions are satisfied, the field can be displayed.

The optional chaining operator (`?.`) is used to safely access a property when an intermediate object may be unavailable.

### E. Difference between validation and visibility

| Property | Field validation | Field visibility |
|---|---|---|
| Purpose | Checks whether the entered value meets the required conditions. | Controls whether the field is displayed. |
| Main concern | User input. | Field display. |
| Example | A mandatory Contract Number must contain a value. | Delivery Instructions are displayed only when delivery is required. |
| Effect | Can prevent form submission when validation fails. | Can hide or display a field based on conditions. |

Validation and visibility are separate concepts. A field can be visible but optional, visible and mandatory, or hidden based on its configured conditions.

## 3.6 Custom logic and data mapping

The Fields module can use additional logic to control how fields behave and how their values are processed.

This logic helps the application handle field-specific requirements that cannot be managed through basic field configuration alone.

Custom logic may be applied at different levels depending on the requirement.

### A. Field-level custom logic

Field-level custom logic is associated with an individual field.

It controls how a particular field behaves based on its configuration or user input.

Examples include:

- Showing or hiding a field based on another field's value.
- Applying a condition to a field.
- Updating a field value based on user input.
- Handling specific field-related behaviour.

For example, a field may be displayed only when the selected Customer Type is Business.

The application checks the configured condition and determines whether the field should be displayed.

### B. Section-level custom logic

Section-level custom logic is applied to a group of fields or a particular section.

It can be used when multiple fields need to follow a common condition or behaviour.

Examples include:

- Controlling the visibility of a group of fields.
- Applying conditions to multiple fields.
- Managing section-specific behaviour.
- Handling relationships between fields in the same section.

### C. Data mapping

Data mapping is the process of connecting the configured field information with the data structure used by the application.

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

### D. Updating field values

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

This is a conceptual example of conditional field behaviour. The actual implementation may use configured scripts, schema properties, or component methods.

If a custom logic script is available in the application, its complete implementation should be examined before describing its full behaviour. A partial script should not be treated as the complete business rule.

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

The purpose of this operation is to retrieve the field configuration and make it available to the component.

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
| `getSchema()` | Retrieves the field schema. |
| `generateSkeletonAndDefaults()` | Helps prepare the initial field data and default values. |
| `getSchemaDetails()` | Helps prepare the schema information required by the component. |
| `schemaPayload` | Contains the field configuration. |
| `dataPayload` | Contains the field values. |
| `dataChunk` | Holds or processes field data within the component, depending on the implementation. |
| `rightLists[schemaFilter]` | Accesses a list using the configured schema filter. |
| `updateFieldValue()` | Handles updating a field value. |
| `field.show` | Represents a field display condition. |
| `field?.others?.isVisible` | Accesses the visibility configuration safely. |

These methods and properties work together to retrieve, prepare, display, and update field information. Their exact responsibilities should be understood from the corresponding implementation in the application.
