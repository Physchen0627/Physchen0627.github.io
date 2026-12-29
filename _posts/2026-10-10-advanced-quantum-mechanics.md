---
layout: coursework
title: "Teaching Assistant, Advanced Quantum Mechanics, Autumn 2026"
permalink: /blogs/2026-autumn-advanced-quantum-mechanics/
coursework: true
---

<style>
.aqm-course > h2 { margin-top: 0; }
.aqm-course .aqm-updated { font-size: 0.875rem; margin-bottom: 0; }
.aqm-course .aqm-equation { max-width: 100%; overflow-x: auto; padding: 0.25rem 0; }
.aqm-course .aqm-equation mjx-container[display="true"] { margin: 1rem 0 !important; }
.aqm-course .aqm-assignments p {
  max-width: none;
}

.aqm-course .aqm-assignments > h3 ~ h3 {
  border-top: 1px solid var(--border-color);
  margin-top: var(--space-8);
  padding-top: var(--space-8);
}

@media (max-width: 600px) {
  .aqm-course .section-card { padding: var(--space-6); }
  .aqm-course .aqm-equation { font-size: 0.9rem; }
}
</style>

<div class="aqm-course" lang="zh-CN" markdown="0">
  <h2>{{ page.title | escape }}</h2>

  <section class="section-card">
    <h3>2026 年秋季《高等量子力学》作业汇总</h3>
    <p>助教办公室：逸夫科技楼南411</p>
    <p>已更新作业次数：{{ page.assignment_count }}</p>
    <p>每周一上课前需交作业</p>
    <p><strong style="color: #d32f2f;">仅作参考，一切请以老师上课布置为准！</strong></p>
    <p class="text-muted aqm-updated">
      最近更新日期：<time datetime="{{ page.last_updated }}">{{ page.last_updated }}</time>
    </p>
  </section>

  <section class="section-card aqm-assignments">
    <h3>作业一</h3>
    <p>1. 推导球坐标下的 \(\hat L_x\) 和 \(\hat L_y\) 算符。</p>
    <p>2. 樱井纯《现代量子力学》第二版，第 1.30 和 1.31 题。</p>

  <h3>作业二</h3>
  <p>已知哈密顿量</p>
    <div class="aqm-equation">
      \[
      \hat H=\frac{\left(\hat{\boldsymbol P}-e\boldsymbol A\right)^2}{2m}+ev.
      \]
    </div>

  <p>（1）求电流密度 \(\boldsymbol j\)。</p>
  <p>（2）若波函数写为</p>
    <div class="aqm-equation">
      \[
      \psi(\boldsymbol r,t)=a(\boldsymbol r,t)e^{i\varphi(\boldsymbol r,t)},
      \]
    </div>
  <p>在极坐标中表示电流密度 \(\boldsymbol j\)。</p>

  <h3>作业三</h3>
  <p>1. 已知哈密顿量</p>
    <div class="aqm-equation">
      \[
      \hat H(t)=\frac{\hat P^2}{2m}+\frac12 m(t)\omega^2\hat x^2,
      \]
    </div>

  <p>其中</p>
    <div class="aqm-equation">
      \[
      m(t)=m_0+\Delta m\cos(2\omega t).
      \]
    </div>

  <p>
      系统在 \(t=0\) 时处于 \(|0\rangle\) 态，
      求 \(t\) 时刻的
      \(\left\langle\hat a^\dagger\hat a\right\rangle_t\)。
  </p>

  <p>2. 推导相互作用绘景中算符的运动方程：</p>
    <div class="aqm-equation">
      \[
      i\hbar\frac{d}{dt}\hat A^I(t) = \left[\hat A^I(t),\hat H_0\right] + i\hbar\left(\frac{\partial\hat A}{\partial t}\right)^I(t).
      \]
    </div>

  <h3>作业四</h3>
  <p>1. 樱井纯《现代量子力学》第二版，第 2.3 题、2.7 题、2.10题、2.12 题。</p>
  <p>2. 已知自由哈密顿量</p>
  <div class="aqm-equation">
  \[
  H_0 =
  \omega_1 |1\rangle\langle 1|
  + \omega_2 |2\rangle\langle 2|
  + \omega_3 |3\rangle\langle 3|.
  \]
</div>

<p>微扰相互作用哈密顿量为</p>
<div class="aqm-equation">
  \[
  H_I(t) = g_1 \cos(\Omega_1 t)|1\rangle\langle 3| + \mathrm{H.c.} + g_2 \cos(\Omega_2 t)|2\rangle\langle 3| + \mathrm{H.c.}
  \]
</div>

<p>频率失谐条件为</p>
<div class="aqm-equation">
  \[
  \Delta =
  \omega_3 - \omega_1 - \Omega_1
  = \omega_3 - \omega_2 - \Omega_2.
  \]
</div>

<p>量级条件为</p>
<div class="aqm-equation">
  \[
  g_1,\,g_2 \ll \Delta \ll
  |\omega_3-\omega_1|,\,
  |\omega_3-\omega_2|,\,
  \omega_1,\,\omega_2.
  \]
</div>

<p>求系统的有效哈密顿量。（\(\hbar=1\)）</p>

  <h3>作业五</h3>
  <p>1. 樱井纯《现代量子力学》第二版，第 3.10 题、3.11 题、3.12题。</p>
  <p>2. 单模热光场</p>
    <div class="aqm-equation">
      \[
      H =
      \hbar \omega (a^\dagger a+\frac{1}{2}).
      \]
    </div>
  <p>求温度为\(T\) 的单模热光场的密度矩阵，由此求出相应的平均光子数 \(\left\langle N\right\rangle = \left\langle a^\dagger a\right\rangle\)。</p>

  <h3>作业六</h3>

  <p>1. 质量为 \(m\)、电荷为 \(q\) 的一维粒子处于势阱 \(V(x)=-\alpha\delta(x)\)，其中 \(\alpha&gt;0\)。其唯一束缚态为</p>
    <div class="aqm-equation">
      \[
      E_0=-\frac{m\alpha^2}{2\hbar^2},\qquad
      \varphi_0(x)=\sqrt{\frac{m\alpha}{\hbar^2}}
      e^{-m\alpha|x|/\hbar^2}.
      \]
    </div>
  <p>正能量 \(E=\hbar^2k^2/(2m)\)（\(k&gt;0\)）对应左右入射的两种散射态。左入射态为</p>
    <div class="aqm-equation">
      \[
      \chi_k(x)=\frac{1}{\sqrt{2\pi}}
      \begin{cases}
      e^{ikx}-\dfrac{e^{-ikx}}{1+i\hbar^2k/(m\alpha)},
      &amp; x&lt;0,\\[6pt]
      \dfrac{i\hbar^2k/(m\alpha)}{1+i\hbar^2k/(m\alpha)}e^{ikx},
      &amp; x&gt;0.
      \end{cases}
      \]
    </div>
  <p>右入射态为 \(\chi_k(-x)\)。</p>

  <p>（1）证明 \(\langle\chi_k|\chi_{k'}\rangle=\delta(k-k')\)，并求正能量态密度 \(\rho(E)\)。可用</p>
    <div class="aqm-equation">
      \[
      \int_{-\infty}^{0}e^{iqx}\,dx
      =\int_{0}^{\infty}e^{-iqx}\,dx
      =\pi\delta(q)-i\operatorname{PV}\frac{1}{q}.
      \]
    </div>

  <p>（2）计算位置算符的矩阵元 \(\langle\chi_k|X|\varphi_0\rangle\)。</p>

  <p>（3）粒子初态为 \(|\varphi_0\rangle\)，受到微扰</p>
    <div class="aqm-equation">
      \[
      W(t)=-q\mathcal E X\sin\omega t,\qquad
      \hbar\omega&gt;-E_0.
      \]
    </div>
  <p>求跃迁到正能连续谱的总跃迁率 \(w\)，并分析其对 \(\omega\) 和场强 \(\mathcal E\) 的依赖。</p>
  <p>2. 樱井纯《现代量子力学》第二版，第 5.39 题、5.41 题。</p>

  <h3>作业七</h3>
  <p>1. 系统初态为 \(H_0\) 的本征态 \(|\varphi_i\rangle\)，受微扰 \(W(t)\) 作用。记 \(W_{fi}(t)=\langle\varphi_f|W(t)|\varphi_i\rangle\)，\(\omega_{fi}=(E_f-E_i)/\hbar\)。令 \(\mathcal P_{if}(t)\) 为跃迁到另一本征态 \(|\varphi_f\rangle\) 的概率，\(w_{if}(t)=d\mathcal P_{if}/dt\)。</p>

  <p>（1）证明在最低非零阶微扰近似下</p>
    <div class="aqm-equation">
      \[
      w_{if}(t)=\frac{1}{\hbar^2}\int_0^t
      e^{i\omega_{fi}\tau}W_{fi}(t)W_{fi}^{*}(t-\tau)\,d\tau
      +\mathrm{c.c.}
      \]
    </div>

  <p>现考虑由大量互不作用的同种系统组成的系综，各系统受到独立的平稳随机微扰。用上横线表示系综平均，设</p>
    <div class="aqm-equation">
      \[
      \overline{W_{fi}(t)}=0,\qquad
      g_{fi}(\tau)=\overline{W_{fi}(t)W_{fi}^{*}(t-\tau)}.
      \]
    </div>
  <p>其中 \(g_{fi}(\tau)\) 在 \(\tau\gg\tau_c\) 时趋于零，\(\tau_c\) 为相关时间。</p>

  <p>（2）求平均跃迁概率 \(\overline{\mathcal P_{if}(t)}\)，并确定平均跃迁率近似不再随时间变化所需的等待时间 \(t_1\)。</p>

  <p>（3）固定 \(\tau_c\)，分析该跃迁率对 \(\omega_{fi}\) 的依赖，并计算 \(g_{fi}(\tau)=|v_{fi}|^2e^{-\tau/\tau_c}\)（\(\tau\ge0\)）时的结果。</p>

  <p>（4）设微扰论仅在 \(t\ll t_2\) 时有效。如何估计 \(t_2\)？获得与时间无关的跃迁率需满足什么条件？能否推广到 \(t\gtrsim t_2\)？</p>

  <p>将上述结果用于 \(\mathcal N\) 个自旋 \(1/2\)、旋磁比为 \(\gamma\) 的自由粒子。粒子处于静磁场 \(\boldsymbol B_0=B_0\hat{\boldsymbol z}\) 中，\(\omega_0=-\gamma B_0\)，封闭在半径为 \(R\) 的球形容器内。相邻两次碰壁的平均飞行时间为 \(\tau_v\)，碰壁持续时间为 \(\tau_a\ll\tau_v\)。飞行时仅受 \(\boldsymbol B_0\) 作用；碰壁时还受方向随机、均方根幅度为 \(b_0\) 的表面磁场 \(\boldsymbol b(t)\) 作用。</p>

  <p>（5）说明下列自相关函数的物理依据：</p>
    <div class="aqm-equation">
      \[
      \overline{b_\mu(t)b_\mu(t-\tau)}
      =\frac{b_0^2}{3}\frac{\tau_a}{\tau_v}e^{-\tau/\tau_a},
      \qquad \mu=x,y,z,\quad \tau\ge0.
      \]
    </div>
  <p>不同分量的交叉相关为零。</p>

  <p>（6）若粒子沿 \(z\) 方向具有微小的宏观磁化强度 \(\mathcal M_z\)，证明</p>
    <div class="aqm-equation">
      \[
      \frac{d\mathcal M_z}{dt}=-\frac{\mathcal M_z}{T_1},
      \]
    </div>
  <p>并用 \(\gamma,B_0,\tau_a,\tau_v,b_0\) 表示纵向弛豫时间 \(T_1\)。</p>

  <p>（7）说明如何通过 \(T_1\) 随 \(B_0\) 的变化测定 \(\tau_a\)。</p>

  <p>（8）说明如何利用不同半径、相同材料容器中的 \(T_1\) 测量结果确定 \(b_0\)。</p>
  <p>2. 系统哈密顿量为：\(H_s = \frac{p^2}{2m} + \frac{1}{2}m\omega^2x^2\)，坐标算符写为零点涨落:</p>
    <div class="aqm-equation">
      \[
      x= x_{zpf}(a + a^\dagger),\qquad x_{zpf} = \sqrt{\frac{\hbar}{2m\omega}}.
      \]
    </div>
  <p> 同时存在热库：</p>
    <div class="aqm-equation">
      \[
      H_B= \sum_{k}(\frac{p_k^2}{2m_k}+\frac{1}{2}m_k \omega_k^2 x_k^2),\qquad
      \]
    </div>
  <p>系统与热库线性耦合：</p>
    <div class="aqm-equation">
      \[
      H_{SB} = AxF, \qquad F = \sum_{k}B_k x_k.
      \]
    </div>
  <p>A 为耦合常数， F 为热库算符。热库算符的非对称量子噪声谱密度定义为：</p>
      <div class="aqm-equation">
      \[
      S_{FF}[\Omega]= \int_{-\infty}^{+\infty}dt \cdot e^{i\Omega t} \left\langle F(t)F(0)\right\rangle_B, \qquad \overline{S_{FF}[\Omega]} = \frac{1}{2}(S_{FF}[\Omega]+S_{FF}[-\Omega]).
      \]
      </div>
  
  <p>（1）证明：</p>
      <div class="aqm-equation">
      \[
      \frac{d}{dt} \left\langle E \right\rangle = P - \Gamma \left\langle E \right\rangle,
      \]
    </div>

    <p>其中：</p>
    <div class="aqm-equation">
      \[
      P = \frac{A^2}{2m}\overline{S_{FF}[\omega]}, \qquad \Gamma = \frac{1}{\hbar^2}A^2 x^2_{zpf}(S_{FF}[\omega] - S_{FF}[-\omega]).
      \]
    </div>

  <p>（2）利用KMS关系，证明量子涨落-耗散关系：</p>
    <div class="aqm-equation">
      \[
      \overline{S_{FF}[\omega]} = \coth (\frac{\beta \hbar \omega}{2}) \frac{\hbar \omega m}{A^2}.
      \]
    </div>
  <p>或者证明 \(\beta = \frac{1}{k_B T}\) 在高温极限 （\(k_B T \gg \hbar\omega\)）下，退化为经典情况：</p>
    <div class="aqm-equation">
      \[
      A^2 \overline{S_{FF}[\omega]} = 2k_B Tm \Gamma.
      \]
    </div>

  <h3>作业八</h3>
  <p>设三维空间中两条光滑、有向、互不相交的曲线：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \mathbf{R}_1(\theta)
      &= \bigl(x_1(\theta),\,y_1(\theta),\,z_1(\theta)\bigr),
      \qquad \theta \in [0,2\pi], \\[6pt]
    \mathbf{R}_2(\varphi)
      &= \bigl(x_2(\varphi),\,y_2(\varphi),\,z_2(\varphi)\bigr),
      \qquad \varphi \in [0,2\pi].
  \end{aligned}
  \]
</div>
<p>满足：\(\mathbf{R}_1(0)=\mathbf{R}_1(2\pi),\mathbf{R}_2(0)=\mathbf{R}_2(2\pi)\)。构造一个拓扑数 \(N=N[\mathbf{R}_1,\mathbf{R}_2]\)，使其能描述两条曲线的套链情况，说明：</p>

<p>（1）如何由电磁学的知识得到 \(N\)的积分表达式。</p>

<p>（2）为什么 \(N\)是整数。</p>

<p>（3）为什么这两条曲线在保持互不相交的连续变形中，拓扑数 \(N\)保持不变。</p>

<p>（4）为什么 \(N\)可以取不同的整数值。</p>

<h3>作业九</h3>
  <p>1.考虑一个二维两能带系统，其哈密顿量可以写为</p>
  <div class="aqm-equation">
    \[
    H(\mathbf{k})=\mathbf{d}(\mathbf{k})\cdot\boldsymbol{\sigma},
    \]
  </div>

  <p> 其中 \(\boldsymbol{\sigma}=(\sigma_x,\sigma_y,\sigma_z)\) 为 Pauli 矩阵，
    \(\mathbf{k}=(k_1,k_2)\) 为二维动量。</p>

  <p>（1）考虑如下哈密顿量：</p>

  <div class="aqm-equation">
    \[
    H(\mathbf{k})
    =
    \sum_{\alpha=1}^{2}\sum_{\beta=x,y}
    \sigma_\beta D_{\beta\alpha}k_\alpha
    +M\sigma_z,
    \]
  </div>

  <p>
    其中 \(D\) 为一个实数 \(2\times 2\) 矩阵，\(M\) 为质量参数。
    将哈密顿量写成
    \(H(\mathbf{k})=\mathbf{d}(\mathbf{k})\cdot\boldsymbol{\sigma}\)
    的形式，并利用
  </p>

  <div class="aqm-equation">
    \[
    F_{12}
    =
    \frac{1}{2|\mathbf d|^3}
    \mathbf d\cdot
    \left(
    \frac{\partial\mathbf d}{\partial k_1}
    \times
    \frac{\partial\mathbf d}{\partial k_2}
    \right)
    \]
  </div>

  <p>
    推导该模型的 Berry 曲率表达式，并计算其在整个二维动量平面上的积分
  </p>

  <div class="aqm-equation">
    \[
    \frac{1}{2\pi}
    \int_{-\infty}^{+\infty}dk_1
    \int_{-\infty}^{+\infty}dk_2\,F_{12}.
    \]
  </div>

  <p>
    说明积分结果与 \(\operatorname{sgn}(M)\) 以及
    \(\operatorname{sgn}(\det D)\) 之间的关系。
  </p>

  <p>（2）进一步考虑如下二维两能带哈密顿量：</p>

  <div class="aqm-equation">
    \[
    H(\mathbf k)
    =
    M\sigma_z
    +(k_+)^{2026}\sigma_-
    +(k_-)^{2026}\sigma_+,
    \]
  </div>

  <p>
    其中
  </p>

  <div class="aqm-equation">
    \[
    k_\pm=k_1\pm ik_2,\qquad
    \sigma_\pm=\frac{\sigma_x\pm i\sigma_y}{2},
    \]
  </div>

  <p>
    将该哈密顿量写成
    \(\mathbf d(\mathbf k)\cdot\boldsymbol{\sigma}\) 的形式，
    分析其在动量空间中的绕数，并讨论参数 \(n\) 对 Berry 曲率积分及
    系统拓扑性质的影响。
  </p>

  <p>2. 考虑一个在球坐标系中定义的矢势\(\mathbf{A}_{-}\)。该矢势在南极点（\(\theta=\pi\)）处存在奇点，其表达式为：</p>

  <div class="aqm-equation">
    \[
    \begin{aligned}
      \mathbf{A}_{-}
      &=
      \mathbf{e}_{\varphi}
      \frac{1-\cos\theta}{2d\sin\theta}.
    \end{aligned}
    \]
  </div>

  <p>同时，给定对应的磁场为：</p>

  <div class="aqm-equation">
    \[
    \mathbf{B}
    =
    \frac{1}{2}\frac{\mathbf{d}}{d^3}.
    \]
  </div>

  <p>其中，\(d\) 表示位置矢量的模长，\(\mathbf{e}_{\varphi}\)为球坐标系中的方位角方向单位矢量。</p>

  <p>证明上述矢势满足以下关系：</p>

  <div class="aqm-equation">
      \[
        \nabla\times\mathbf{A}_{-}
        =
        \mathbf{B}
      \]
  </div>

  <h3>作业十</h3>
  <p>1.考虑二维两能带模型，其布洛赫哈密顿量为： </p>
  <div class="aqm-equation">
    \[
    \begin{aligned}
      H(\mathbf{k})
      &= \sin(2k_x)\,\sigma_x + \sin(2k_y)\,\sigma_y 
       + \bigl(M-\cos k_x-\cos k_y\bigr)\sigma_z .
    \end{aligned}
    \]
  </div>
  <p>
    取第一布里渊区为 \( (k_x,k_y)\in(-\pi,\pi)^2 \)。
    求能隙闭合时的全部临界参数 \(M\)及其对应的动量点，
    并按课堂上的符号约定计算各有隙区间内下能带的陈数 \(C\)。
  </p>

  <p>
    2.设含时哈密顿量 \(H(t)=H(\mathbf{R}(t))\) 的瞬时能谱非简并。
    简记瞬时本征态 \(\lvert n(\mathbf{R}(t))\rangle\) 为
    \(\lvert n(t)\rangle\)，对应的本征能量为 \(E_n(t)\)。
    将系统状态展开为
  </p>
  <div class="aqm-equation">
    \[
    \begin{aligned}
      \lvert\Psi(t)\rangle
        &= \sum_n C_n(t)\,e^{-i\theta_n(t)}\lvert n(t)\rangle, \\
      \theta_n(t)
        &= \frac{1}{\hbar}\int_0^t E_n(t')\,\mathrm{d}t' .
    \end{aligned}
    \]
  </div>
  <p>从含时薛定谔方程和瞬时本征方程出发，推导：</p>
  <div class="aqm-equation">
    \[
    \begin{aligned}
      \frac{\mathrm{d}C_\ell(t)}{\mathrm{d}t}
      &= -C_\ell(t)
      \left\langle \ell(t)\left|
        \frac{\partial}{\partial t}
      \right|\ell(t)\right\rangle \\
      &\quad - \sum_{m\ne\ell}
      C_m(t)\,e^{-i[\theta_m(t)-\theta_\ell(t)]}
      \frac{
        \left\langle \ell(t)\left|
          \frac{\partial H(t)}{\partial t}
        \right|m(t)\right\rangle
      }{
        E_m(t)-E_\ell(t)
      } .
    \end{aligned}
    \]
  </div>

  <p>3.已知\(I=-eV\)，其中有:</p>
  <div class="aqm-equation">
    \[
    \begin{aligned}
      V
      &= \frac{dr}{dt}
      = \frac{1}{i\hbar}[r,H],
    \end{aligned}
    \]
  </div>
  <p>推导其在一阶修正下的均值。</p>

  <h3>作业十一</h3>
  <p>1.考虑二维平面内电子，沿强磁场\(\mathbf{B} = B\hat{e_{z}}\)方向运动，取\(A=(0,B_{x},0)\)(Landau规范)，原哈密顿量为：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    H_0 
      &= \frac{1}{2m}[p_{x}^2 + (p_{y} + eB_{x})^2],
  \end{aligned}
  \]
  </div>
  <p>本征波函数为：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \Psi_{nk}(x,y)
      &= Ne^{ikx}H_{n}(\frac{x+kl_{B}^2}{l_{B}})exp[-\frac{(x+kl_{B}^2)^2}{2l_{B}^2}],
  \end{aligned}
  \]
  </div>
<p>现加入一电场\(V=eE_{x}\), 求解：</p>

<p>（1）求加入电场后的本征波函数。</p>

<p>（2）求加入电场后的能量本征值。</p>

<p>（3）求电子沿着\(y\)方向的运动速度。</p>

<p>2.验证动量算子\(\mathbf{P}\)也是矢量算子。</p>

<h3>作业十二</h3>

  <p>1. 证明：</p>
    <div class="aqm-equation">
      \[
      [H,\vec{L}]=0,[H,L_i] \neq 0.
      \]
    </div>
  
  <p>2. 求证\(J_{+}\)对应的递推关系以及图示。</p>

  <p>3.考虑一个氘原子（由一个自旋\(I = 1\)的核与一个电子构成）。电子的角动量为\(\mathbf{J}=\mathbf{L}+\mathbf{S}\)，这里的\(\mathbf{L}\)是电子轨道角动量，\(\mathbf{S}\)是它的自旋。原子的总角动量是\(\mathbf{F}=\mathbf{J}+\mathbf{I}\)，其中\(I\)是核的自旋。我们用\(J(J+1){\hbar}^2\)和\(F(F+1){\hbar}^2\)分别表示各自的本征值。</p>
  
  <p>（1）对于基态1s中的氘原子，量子数\(J\)与\(F\)的可能值如何？</p>

  <p>（2）对于激发态2p中的氘原子，回答同一问题。</p>

  <p>4.氢原子核就是自旋\(I=1/2\)的质子。</p>

  <p>（1）沿用上题中符号，对于2p态的氢原子，\(J\)与\(F\)的可能值如何？</p>

  <p>（2）假设\({\ket{n,l,m}}\)是氢原子的哈密顿算符\(H_0\)的定态。氢原子无自旋，再设将\(\mathbf{L}\)和\(\mathbf{S}\)相加以构成\(\mathbf{J}\)时所得到的基为\({\ket{n,l,s,J,M_J}}\)（\(M_J \hbar\)是\(J_z\)的本征值）；将\(\mathbf{J}\)和\(\mathbf{I}\)相加以构成\(\mathbf{F}\)时所得到的基为\({\ket{n,l,s,J,I,F,M_F}}\)，\(M_F \hbar\)是\(F_z\)的本征值。电子的磁矩算符为：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \mathbf{M} 
      &= \mu_{B} (\mathbf{L}+2\mathbf{S})/\hbar
  \end{aligned}
  \]
  </div>
  <p>在2p态中，与\(J\)和\(F\)的固定值对应的\(2F+1\)个矢量为：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \ket{n=2,l=1,s=\frac{1}{2},J,I=\frac{1}{2},F,M_F}
  \end{aligned}
  \]
  </div>
  <p>张成子空间\(\mathscr{E}(n=2,l=1,s=1/2,J,I=1/2,F)\);在每一个这样的子空间\(\mathscr{E}\)中，根据投影定理，可以写出：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \mathbf{M} 
      &= g_{JF}\mu_{B}\mathbf{F}/\hbar
  \end{aligned}
  \]
  </div>
  <p>试计算对应于2p态的郎德因子\(g_{JF}\)的诸可能值。</p>

  <h3>作业十三</h3>

  <p>1.利用课堂定义的符号约定，完成两个问题。</p>

  <p>（1）验证\([\mathbf{J}, \mathbf{T_{Q}^{k}}]\)之间的对易关系，从而证明它是不可约球张量算子。</p>

  <p>（2）讨论\(D(R)\,T^{(k)}_Q\,D^\dagger(R)\)，从而验证它是不可约球张量算子。</p>

  <p>2.考虑轨道角动量量子数为\(\ell\geq 1\)，自旋角动量为\(s=\tfrac12\)的粒子。总角动量为：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \mathbf{J} 
      &= \mathbf{L}+\mathbf{S}
  \end{aligned}
  \]
  </div>
  <p>手动推导两组耦合态在非耦合基下的展开式，从中读出CG系数。</p>

  <p>（1）从归一化的最高权态：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \left|\ell+\tfrac12,\ell+\tfrac12\right\rangle
    &= |\ell,+\rangle 
  \end{aligned}
  \]
  </div>
  <p>出发，利用\(J_-=L_-+S_-\)逐次降低\(M\)，证明：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \left|\ell+\tfrac12,M\right\rangle
    &= \frac{1}{\sqrt{2\ell+1}}
    \Bigl[
    \sqrt{\ell+\tfrac12+M}\,
    \left|M-\tfrac12,+\right\rangle
    + \sqrt{\ell+\tfrac12-M}\,
    \left|M+\tfrac12,-\right\rangle
    \Bigr]. 
  \end{aligned}
  \]
  </div>
  <p>（2）证明：</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    \left|\ell-\tfrac12,M\right\rangle
    &= \frac{1}{\sqrt{2\ell+1}}
    \Bigl[
    \sqrt{\ell+\tfrac12+M}\,
    \left|M+\tfrac12,-\right\rangle
    - \sqrt{\ell+\tfrac12-M}\,
    \left|M-\tfrac12,+\right\rangle
    \Bigr].
  \end{aligned}
  \]
  </div>

  <h3>作业十四</h3>

  <p>已知</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    H =
    \frac{p^2}{2m} - \frac{\alpha}{r},
    \vec{M} =
    \frac{1}{2m} (\vec{P} \times \vec{L} - \vec{L} \times \vec{P})
  \end{aligned}
  \]
  </div>
  <p>利用\(L \times P = -P \times L + 2i\hbar P\)，记</p>
  <div class="aqm-equation">
  \[
  \begin{aligned}
    A = P \times L - i\hbar P,
    n = \frac{\vec{r}}{r}
  \end{aligned}
  \]
  </div>
  <p>得</p>                      
  <div class="aqm-equation">
  \[
  \begin{aligned}
    M = \frac{\vec{A}}{m} - \alpha \vec{n}
  \end{aligned}
  \]
  </div>
  <p>证明：</p>

  <p>（1）\([M,H] = 0\),</p>

  <p>（2）\(M \cdot L = L \cdot M = 0\),</p>

  <p>（3）\(M^2 = \frac{2}{m}H(L^2 + \hbar^{2}) + \alpha^{2}\),</p>

  <p>（4）\([M_{i},M_{j}] = -\frac{2i\hbar}{m}\varepsilon_{ijk}HL_{k}\).</p>

  </section>
</div>

<style>
.aqm-course {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  column-gap: var(--space-6);
  align-items: start;
}

.aqm-course > h2,
.aqm-course > .section-card {
  grid-column: 2;
  min-width: 0;
}

.aqm-course .aqm-nav {
  grid-column: 1;
  grid-row: 1 / span 3;
  position: sticky;
  top: var(--space-6);
  max-height: calc(100vh - var(--space-6) - var(--space-6));
  overflow-y: auto;
  padding: var(--space-4);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
}

.aqm-course .aqm-nav-title {
  margin: 0 0 var(--space-3);
  color: var(--text-primary);
  font-size: 0.875rem;
  font-weight: 600;
}

.aqm-course .aqm-nav-list {
  display: grid;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.aqm-course .aqm-nav-list li {
  margin: 0;
  padding: 0;
}

.aqm-course .aqm-nav a {
  display: block;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  font-size: 0.875rem;
  line-height: 1.6;
  text-decoration: none;
}

.aqm-course .aqm-nav a:hover,
.aqm-course .aqm-nav a[aria-current="location"] {
  background: var(--accent-light);
  color: var(--accent);
}

.aqm-course .aqm-nav a[aria-current="location"] {
  font-weight: 600;
}

.aqm-course .aqm-nav a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.aqm-course .aqm-assignments > h3 {
  scroll-margin-top: var(--space-6);
}

@media (max-width: 960px) {
  .aqm-course {
    display: block;
  }

  .aqm-course .aqm-nav {
    position: static;
    max-height: none;
    margin: var(--space-6) 0;
  }

  .aqm-course .aqm-nav-list {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }
}
</style>

<script>
(() => {
  function initAssignmentNav() {
    const course = document.querySelector(".aqm-course");
    if (!course || course.querySelector(".aqm-nav")) return;

    const headings = Array.from(
      course.querySelectorAll(".aqm-assignments > h3")
    ).filter(heading =>
      /^作业\s*[零〇一二三四五六七八九十百0-9]+$/.test(
        heading.textContent.trim()
      )
    );

    if (!headings.length) return;

    const nav = document.createElement("nav");
    nav.className = "aqm-nav";
    nav.setAttribute("aria-label", "作业目录");
    nav.innerHTML = `
      <p class="aqm-nav-title">作业目录</p>
      <ul class="aqm-nav-list"></ul>
    `;

    const list = nav.querySelector("ul");
    const links = headings.map((heading, index) => {
      if (!heading.id) heading.id = `assignment-${index + 1}`;

      const item = document.createElement("li");
      const link = document.createElement("a");

      link.href = `#${encodeURIComponent(heading.id)}`;
      link.textContent = heading.textContent.trim();

      item.append(link);
      list.append(item);
      return link;
    });

    const assignments = course.querySelector(".aqm-assignments");
    if (assignments) assignments.before(nav);

    function updateActive() {
      let current = 0;

      headings.forEach((heading, index) => {
        if (heading.getBoundingClientRect().top <= 96) {
          current = index;
        }
      });

      links.forEach((link, index) => {
        if (index === current) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    let scheduled = false;
    function scheduleUpdate() {
      if (scheduled) return;
      scheduled = true;

      requestAnimationFrame(() => {
        updateActive();
        scheduled = false;
      });
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate, { once: true });
    updateActive();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAssignmentNav, {
      once: true
    });
  } else {
    initAssignmentNav();
  }
})();
</script>