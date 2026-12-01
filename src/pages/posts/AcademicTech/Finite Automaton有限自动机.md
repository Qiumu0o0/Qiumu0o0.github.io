**Def(Finite Automaton)**

A **finite automaton** is a five-tuple:

$$
G=(Q,E,\delta,Q_0,F),
$$

where Q is a set of **states**, E is a set of **events**, $\delta$ is the **transition**, which is a function from $Q\times E \to 2^Q$. $Q_0 \subseteq Q$ is a set of **initial states**, $F\subseteq Q$ is a set of **final states**.

> 上述定义参照 Wintenberg 等（2022）[1] 的 §1.1 “Preliminaries & notation”，其中用 $\delta$ 和 $F$ 分别表示原文中的转移函数 $f$ 和标记状态集 $Q_m$。