---
title: "【Linux】手动配置网络设置静态IP地址 + Parallels中Mac和Linux虚拟机共享文件夹"
description: "上篇博文我们已经安装好了Redhat6.5的虚拟机，接下来我们开始手动配置静态IP地址 + 命令行实现Parallels共享文件夹！！！"
publishDate: 2016-12-30T08:38:52+08:00
updatedDate: 2019-12-01T00:06:34+08:00
tags:
  - "操作系统"
  - "Linux"
language: "Chinese"
---

上篇博文我们已经安装好了Redhat6.5的虚拟机，接下来我们开始手动配置静态IP地址 + 命令行实现Parallels共享文件夹！！！

<!-- more -->

# 手动配置网络

接着上一节，安装完成之后，重启系统，然后输入用户名和密码，进入全新的RedHat6.5系统

![](/images/posts/20161229/34.webp)

因为之前我们并没有配置过网络，所以，如果这时候我们查看网络配置`ifconfig`，只能得到两个网络信息，一个是回环地址，还有一个是虚拟网卡的地址，这两个都是无法连接到外网的

![](/images/posts/20161229/35.webp)

那我们就来一步步配置下网络吧。其实很简单，总共就3步，分别修改3个文件就好了

## 1、/etc/sysconfig/network

第一个文件位于`/etc/sysconfig`目录下的`network`文件，我们用`vim /etc/sysconfig/network`命令来查看一下这个文件吧。

可以看到，第一行`NETWORKING=yes`表示启用网络；第二行是我们在网络中的主机名称

![](/images/posts/20161229/37.webp)

## 2、/etc/resolv.conf

第二个文件，我们输入`vim /etc/resolv.conf`来查看并修改，输入下列3行命令

```bash
search localdomain
nameserver 114.114.114.114
nameserver 8.8.8.8
```

如图所示:

![](/images/posts/20161229/38.webp)

如果之前我们没有在安装时进行配置，这个文件应该是空的，这个文件主要是配置DNS，这样我们在ping诸如`www.google.com`时才能解析到正确的IP地址去。

## 3、/etc/sysconfig/network-scripts/ifcfg-eth0

最后这个文件也是最重要的文件，就是配置我们的网卡信息。  
我们知道一般linux都有一个`eth0`的网卡，我们要修改的正是这个， 输入：`vim /etc/sysconfig/network-scripts/ifcfg-eth0`

下图是没有修改之前的文件内容

![](/images/posts/20161229/39.webp)

因为要配置成静态的IP地址，所以我们先来看一下当前虚拟机的IP地址池在哪个范围内，首先查看Parallels的设置：

![](/images/posts/20161229/40.webp)

在`Advanced`栏目下，点击`Change settings...`

![](/images/posts/20161229/41.webp)

我们看到在`Shared`下面，是DHCP的地址池起始和终止的IP地址，我们看到我的是在`10.211.55`网段

![](/images/posts/20161229/42.webp)

知道网段以后，我们就回到之前的文件，然后修改成这样：

![](/images/posts/20161229/43.webp)

- ONBOOT 字段表示是否开机是自动启用该网卡
- BOOTPROTO 字段表示IP地址是动态DHCP还是静态STATIC，初始值是DHCP，我们把它改成**STATIC**
- IPADDR 字段就是我们要设置的静态IP地址了，我们把它设置成*10.211.55.9*
- GATEWAY 字段表示网关，一般都是*.1*做为网关
- NETMASK 字段表示子网掩码，这个学过网络的基本都知道要填写 *255.255.255.0*

这样，网络就配置完成了，然后我们通过`ifconfig`命令来查看我们刚刚配置好的`eth0`网卡

![](/images/posts/20161229/44.webp)

发现并没有IP地址啊， 没有关系，我们配置完了网络以后，需要重新启动一下网络，我们输入下面的命令`service network restart`  
再次查看一下eth0的网络配置，是不是发现IP地址已经配置成我们之前设置的静态地址*10.211.55.9*了呢？

![](/images/posts/20161229/45.webp)

ping一下baidu，也是可以ping通了的

![](/images/posts/20161229/46.webp)

然后我们回到Mac系统，在终端中看看能不能SSH到我们自己的虚拟机上

![](/images/posts/20161229/47.webp)

# 设置共享文件夹

Parallels和VirtualBox以及VMWare一样，都是有共享本地文件夹的功能的，这个功能让我们可以在虚拟机中直接访问到宿主机的文件。  
这个功能对于像我这样习惯在Mac的终端中操作虚拟机的用户来说，真的非常实用。  
Parallels启用这个功能需要首先安装`Parallels tools`工具，这个工具如果有桌面系统的话很容易安装，但是对于只有命令行的系统来说，就需要一些额外的步骤了。

首先，安装工具的入口有两个，你可以通过点击虚拟机窗口菜单栏中的黄色感叹号来安装

![](/images/posts/20161229/48.webp)

或者通过Parallels菜单栏中**Actions**栏目中的**intall parallels tools…**选项来安装

![](/images/posts/20161229/49.webp)

点击Continue

![](/images/posts/20161229/50.webp)

这样就相当于装入了CD光盘，我们需要手动将其挂载在我们的文件系统中，输入下面的命令：

```bash
mkdir /media/cdrom
mount -o exec /dev/sr0 /media/cdrom
```

这样我们就把CD盘挂到了`/media/cdrom`目录中，然后我们cd到这个目录中，执行

```bash
./install
```

![](/images/posts/20161229/51.webp)

就会弹出安装提示，然后我们一路Next下去就好了，期间可能会去下载一些依赖库，大概需要2，3分钟左右

![](/images/posts/20161229/52.webp)

安装完成！

![](/images/posts/20161229/53.webp)

之后，我们在Mac系统中，cd到`/media`目录中，会发现多了一个`psf`目录，这个目录，就是`parallels shared folder`的缩写，查看一下这个目录，会发现有两个目录

![](/images/posts/20161229/54.webp)

这两个目录就是我们之前在Parallels设置中的Sharing选项下的对应，我们可以通过点击图中黄色框内的**Custom Folders**来设定我们自己的目录。

![](/images/posts/20161229/55.webp)

---

以上，就是Linux手动配置网络环境和设置Parallels的方法全过程。有问题欢迎留言，一起研究~
