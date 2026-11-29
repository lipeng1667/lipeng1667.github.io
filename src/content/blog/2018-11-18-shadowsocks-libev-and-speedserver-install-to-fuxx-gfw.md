---
title: "【翻墙】搭建 SS 服务并开启锐速"
description: "因为 GFW 一直在封各大 VPS 的端口，所以我们的 SS 服务需要不断新搭建，这里就记录下搭建 SS 和开启 serverspeeder(锐速)的全过程。"
publishDate: 2018-11-18T16:34:16+08:00
updatedDate: 2019-12-01T00:06:34+08:00
tags:
  - "技术杂谈"
  - "SS"
language: "Chinese"
---

因为 GFW 一直在封各大 VPS 的端口，所以我们的 SS 服务需要不断新搭建，这里就记录下搭建 SS 和开启 serverspeeder(锐速)的全过程。

<!-- more -->

# 前提

- 你已经购买了某个 VPS 的服务器
- vps 服务器版本最好是 CentOS6 内核
- 熟悉linux 的相关命令操作，能够 ssh 登录你自己的服务器
- 你已经不是 ss 的小白用户，知道一些相关的配置

# 修改内核版本

首先为了能顺利使用 serverspeeder(锐速)，我们最好是在 Centos6的内核上，并且需要修改内核版本为`2.6.32-504.3.3.el6.x86_64`

命令行执行下面两个命令：

```bash
$ rpm -ivh http://soft.91yun.org/ISO/Linux/CentOS/kernel/kernel-firmware-2.6.32-504.3.3.el6.noarch.rpm
$ rpm -ivh http://soft.91yun.org/ISO/Linux/CentOS/kernel/kernel-2.6.32-504.3.3.el6.x86_64.rpm --force
```

等待下载并安装，可能需要3-5分钟。  
之后检查内核是否安装成功

```bash
rpm -qa | grep kernel
```

在内核列表中能看到`2.6.32-504.3.3.el6.x86_64`就表示安装成功了。`reboot`重启服务器后，输入`uname -r` 查看内核是否修改成功。

# 安装 shadowsocks-libev

libev 版本更精简，消耗资源更少，安装很简单，github 上有大牛写好了脚本，我们只需要上传到服务器上，执行就好了。可以从[这里(shadowsocks-liev.sh)](http://www.microwu.com/MichaelLee/shadowsocks-libev.sh)下载安装脚本。

只有直接运行就可以实现一键安装了，期间会询问一些诸如密码、端口、加密方式等问题，按照自己的喜好来吧。

# 开启 TCP Fast Open

Tcp fast open 可以让我们的传输更快，也就是上网速度更快，

## 修改相关配置文件

用 vim 打开`/etc/rc.local`文件，在文件末尾添加如下内容：

```
echo 3 > /proc/sys/net/ipv4/tcp_fastopen
```

接下来用 vim 打开`/etc/sysctl.conf` 文件，在文件末尾添加如下内容：

```
net.ipv4.tcp_fastopen = 3
```

接下来打开 shadowsocks 的配置文件，`/etc/shadowsocks-libev/config.json`  
把其中的 fast_open 由默认的 false 修改成 true， `"fast_open":true`  
然后重启 shadowsocks， `/etc/init.d/shadowsocks restart`

# 安装锐速 serverspeeder

锐速的安装同样很简单，有现成的一键脚本，从[这里(serverspeed-all.sh)](http://www.microwu.com/MichaelLee/serverspeeder-all.sh)来下载并安装。

---

至此，服务器端的所有步骤都已经完成了，其他ss 相关的例如客户端或者配置的信息，网上很多文章都有介绍，这里就不再重复写了。如果问题，也可以给我邮件或者留言。
