---
layout: doc
title: "AdvancedActorTransform Documentation"
theme: unreal
hero_title: AdvancedActorTransform
hero_sub: "Documentation"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: AdvancedActorTransform, url: /unreal/AdvancedActorTransform/}
  - {name: Documentation}
---
![Logo](Images/Logo.png)

# **Advanced Actor Transform - How to setup:**
Welcome to the updated version of AdvancedActorTransform, if you are looking for the documentation for the older version, it's still mantained in this repository but the first version is deprecated and will no longer be updated or distributed.

- Download AdvancedActorTransform from [FAB](https://www.fab.com/listings/f170f0d0-8aa3-4de7-ae93-e8f060ef7003) and add it to your project
- Feel free to delete the ExampleContent folder in case you don't need it
- Click a column header of the following table to go to the documentation of the version you need:

|VERSION COMPARISON | [AAT 1.0](/unreal/AdvancedActorTransform/docs/V1.0/) | [AAT 2.0](/unreal/AdvancedActorTransform/docs/V2.0/) |
|-------------------------------------------|-----------------------|-----------------------------------------------|
|Works at runtime                           | NO                    | YES                                           |
|Supports Instanced Static Meshes           | NO                    | YES                                           |
|Supports Particle Systems / Text / Lights  | YES                   | NO, Only static and skeletal meshes           |
|Supports many instances                    | No, it becomes laggy  | Tested with 250000 instances without issues   |
|Affects collision                          | Yes                   | No                                            |
|Instances can be controlled independently  | Yes, with tags        | Yes, with material instances                  |
|Easy to use                                | Yes, very basic setup | Requires a bit of experience with materials   |
|Supports distance from component           | Yes                   | Yes                                           |
|Supports distance from camera              | No                    | Yes                                           |
|Supports animation with timea              | No                    | Yes                                           |
|Supports Material Parameter Collections    | No                    | Yes                                           |