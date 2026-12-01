---
layout: ../../layouts/DefinitionLayout.astro
title: '有限自动机与正则语言'
englishName: 'Finite Automaton and Regular Language'
category: '自动机理论'
aliases: ['FA', 'Regular Language']
description: ''
---

**Def(Finite Automaton)**

A **finite automaton** is a five-tuple:

$$
G=(Q,E,\delta,Q_0,F),
$$

where Q is a set of **states**, E is a set of **events**, $\delta$ is the **transition**, which is a function from $Q\times E \to 2^Q$. $Q_0 \subseteq Q$ is a set of **initial states**, $F\subseteq Q$ is a set of **final states**.

> 上述定义参照 Wintenberg 等（2022）[1] 的 §1.1 “Preliminaries & notation”，其中用 $\delta$ 和 $F$ 分别表示原文中的转移函数 $f$ 和标记状态集 $Q_m$。

**定义（正则语言，Regular Language）**

设 $E$ 为有限字母表。语言 $L\subseteq E^*$ 称为正则语言，当且仅当存在有限自动机 $G=(Q,E,\delta,Q_0,F)$，使得

$$
L=L_m(G).
$$

其中，$L_m(G)$ 表示自动机 $G$ 接受的语言，即要求 $G$ 接受的语言恰好为 $L$。

> 上述定义参照 Hopcroft、Motwani 和 Ullman 的教材 *Introduction to Automata Theory, Languages, and Computation*（第 3 版）[3]，并沿用本文的有限自动机记号。

这样的定义路线是通过 NFA -> Regular Language 进行的，和一般的 DFA -> Regular Language 有所不同。不过，由于 NFA 和 DFA 是等价的，所以这样的定义也是合理的。
