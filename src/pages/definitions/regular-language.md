---
layout: ../../layouts/DefinitionLayout.astro
title: '正则语言'
englishName: 'Regular Language'
category: '自动机理论'
aliases: ['Regular Language']
description: ''
---

**定义（正则语言，Regular Language）**

设 $\Sigma$ 为有限字母表。语言 $L\subseteq\Sigma^*$ 称为**正则语言**，当且仅当存在一个 [DFA](/definitions/dfa/) $G$，使得

$$
L=L(G),
$$

其中，$L(G)$ 表示 $G$ 所接受的全部字符串组成的语言。

由于 [DFA](/definitions/dfa/) 与 [NFA](/definitions/nfa/) 具有相同的表达能力，也可以等价地说：语言 $L$ 是正则语言，当且仅当存在一个 NFA $G$ 使得 $L=L(G)$。

> 参考文献：[*Introduction to Automata Theory, Languages, and Computation, Third Edition*](https://www.informit.com/store/introduction-to-automata-theory-languages-and-computation-9780321455369)
