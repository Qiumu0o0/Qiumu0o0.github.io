---
layout: ../../layouts/DefinitionLayout.astro
title: '确定有限自动机'
englishName: 'Deterministic Finite Automaton'
category: '自动机理论'
aliases: ['DFA']
description: ''
---

**定义（确定有限自动机，Deterministic Finite Automaton）**

一个**确定有限自动机**（DFA）是一个五元组

$$
G=(Q,\Sigma,\delta,q_0,F),
$$

其中：

- $Q$ 是有限的**状态集合**；
- $\Sigma$ 是有限的**输入字母表**；
- $\delta:Q\times\Sigma\to Q$ 是**转移函数**；
- $q_0\in Q$ 是**初始状态**；
- $F\subseteq Q$ 是**接受状态集合**。

“确定”意味着：对于任意状态 $q\in Q$ 和任意输入符号 $a\in\Sigma$，$\delta(q,a)$ 都唯一确定一个后继状态。

每个 [DFA](/definitions/dfa/) 都可以视为一种特殊的 [NFA](/definitions/nfa/)；两者能够识别的语言类别相同，即 [Regular Language](/definitions/regular-language/)。

> 参考文献：[*Introduction to Automata Theory, Languages, and Computation, Third Edition*](https://www.informit.com/store/introduction-to-automata-theory-languages-and-computation-9780321455369)
