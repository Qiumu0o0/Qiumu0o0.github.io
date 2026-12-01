---
layout: ../../layouts/DefinitionLayout.astro
title: '非确定有限自动机'
englishName: 'Nondeterministic Finite Automaton'
category: '自动机理论'
aliases: ['NFA']
description: ''
---

**定义（非确定有限自动机，Nondeterministic Finite Automaton）**

一个**非确定有限自动机**（NFA）是一个五元组

$$
G=(Q,\Sigma,\delta,q_0,F),
$$

其中：

- $Q$ 是有限的**状态集合**；
- $\Sigma$ 是有限的**输入字母表**；
- $\delta:Q\times\Sigma\to 2^Q$ 是**转移函数**；
- $q_0\in Q$ 是**初始状态**；
- $F\subseteq Q$ 是**接受状态集合**。

与 [DFA](/definitions/dfa/) 不同，对于一个状态 $q\in Q$ 和输入符号 $a\in\Sigma$，NFA 可以没有后继状态，也可以同时具有一个或多个后继状态。因此，$\delta(q,a)$ 是 $Q$ 的一个子集。

NFA 与 [DFA](/definitions/dfa/) 具有相同的表达能力：每个 NFA 都存在一个识别相同语言的 DFA。因此，NFA 所识别的语言同样是 [Regular Language](/definitions/regular-language/)。

> 参考文献：[*Introduction to Automata Theory, Languages, and Computation, Third Edition*](https://www.informit.com/store/introduction-to-automata-theory-languages-and-computation-9780321455369)
