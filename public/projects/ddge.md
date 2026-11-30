## Overview

**DDGE (Digital Dreamers' Game Engine)** is a proprietary game engine developed by Digital Dreamers, written primarily
in C++20.

The project main focus is providing a custom game development environment built around modern technologies, with the
focus on low-level graphics programing and engine development.

Currently, DDGE is under active development.

## Technology Stack

| Technology      | Purpose                                                          |
|-----------------|------------------------------------------------------------------|
| C++20           | Core engine development                                          |
| GLFW            | Window and input management                                      |
| Vulkan          | Graphics API and rendering backend                               |
| NVRHI           | Hardware abstraction layer, using a custom Digital Dreamers fork |
| Slang           | Shader development                                               |
| Dear ImGui      | Debug and editor GUI                                             |
| entt            | ECS                                                              |
| stb_image       | Image loading                                                    |
| cgltf           | GLTF files loading                                               |
| tiny_obj_loader | OBJ files loading                                                |
| ufbx            | FBX files loading                                                |
| miniaudio       | Audio engine                                                     |
| stb_vorbis      | miniaudio dependency for loading Ogg Vorbis audio                |
| nholmann::json  | JSON utility library                                             |
| Jolt Physics    | Physics engine                                                   |
| luau            | Scripting                                                        |

## Architecture

DDGE is design around a custom engine architecture, with a preference with maintaining control over its system.

Its graphics infrastructure is built around Vulkan, with NVRHI providing an abstraction layer over the graphics API.

Digital Dreamers maintains its own fork of NVRHI, allowing the team to adapt the library to the engine's requirements.

## Development

DDGE is actively developed by Digital Dreamers, with a focus on building and refining its core engine systems.

Development is an ongoing process, involving the implementation of new features, improvements to existing systems,
and the integration of third-party libraries.

As the engine evolves, its architecture and systems are continuously adapted to meet the project's requirements.

## About the Project

DDGE is developed by **Digital Dreamers** as a proprietary project.
